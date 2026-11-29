(() => {
    "use strict";

    const canvas = document.getElementById("pdfCanvas");
    const stage = document.getElementById("pdfStage");
    const loading = document.getElementById("pdfLoading");
    const loadingProgress = document.getElementById("pdfLoadingProgress");
    const currentLabel = document.getElementById("pdfCurrentPage");
    const totalLabel = document.getElementById("pdfTotalPages");
    const previous = document.getElementById("pdfPrev");
    const next = document.getElementById("pdfNext");
    const fullscreen = document.getElementById("pdfFullscreen");
    const hitLeft = document.getElementById("pdfHitLeft");
    const hitRight = document.getElementById("pdfHitRight");

    if (!window.pdfjsLib || !canvas || !stage) return;

    pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    let documentProxy = null;
    let pageNumber = 1;
    let rendering = false;
    let pendingPage = null;
    let activeRender = null;

    function fitScale(page) {
        const viewport = page.getViewport({ scale: 1 });
        const availableWidth = Math.max(100, stage.clientWidth - 36);
        const availableHeight = Math.max(100, stage.clientHeight - 36);
        return Math.min(availableWidth / viewport.width, availableHeight / viewport.height);
    }

    async function renderPage(requestedPage) {
        if (!documentProxy) return;
        if (rendering) {
            pendingPage = requestedPage;
            if (activeRender) activeRender.cancel();
            return;
        }

        rendering = true;
        let nextPage = requestedPage;
        try {
            do {
                pendingPage = null;
                pageNumber = Math.max(1, Math.min(nextPage, documentProxy.numPages));
                const page = await documentProxy.getPage(pageNumber);
                const scale = fitScale(page);
                const viewport = page.getViewport({ scale });
                const outputScale = window.devicePixelRatio || 1;

                canvas.width = Math.floor(viewport.width * outputScale);
                canvas.height = Math.floor(viewport.height * outputScale);
                canvas.style.width = `${viewport.width}px`;
                canvas.style.height = `${viewport.height}px`;

                const context = canvas.getContext("2d");
                context.setTransform(outputScale, 0, 0, outputScale, 0, 0);
                activeRender = page.render({ canvasContext: context, viewport });
                await activeRender.promise;

                if (currentLabel) currentLabel.textContent = String(pageNumber).padStart(2, "0");
                if (totalLabel) totalLabel.textContent = String(documentProxy.numPages).padStart(2, "0");
                nextPage = pendingPage;
            } while (nextPage !== null);
        } catch (error) {
            if (error?.name !== "RenderingCancelledException") {
                console.error("PDF render error:", error);
            }
        } finally {
            activeRender = null;
            rendering = false;
            if (pendingPage !== null) {
                const queuedPage = pendingPage;
                pendingPage = null;
                renderPage(queuedPage);
            }
        }
    }

    function goToPage(nextPage) {
        if (!documentProxy) return;
        renderPage(Math.max(1, Math.min(nextPage, documentProxy.numPages)));
    }

    previous?.addEventListener("click", () => goToPage(pageNumber - 1));
    next?.addEventListener("click", () => goToPage(pageNumber + 1));
    hitLeft?.addEventListener("click", () => goToPage(pageNumber - 1));
    hitRight?.addEventListener("click", () => goToPage(pageNumber + 1));

    async function updateFullscreenLabel() {
        if (!fullscreen) return;
        const active = document.fullscreenElement === document.getElementById("pdfViewer");
        fullscreen.textContent = active ? "EXIT FULLSCREEN" : "FULLSCREEN";
        fullscreen.setAttribute("aria-label", active ? "Exit fullscreen" : "Enter fullscreen");
        if (documentProxy) renderPage(pageNumber);
    }

    fullscreen?.addEventListener("click", async () => {
        const viewer = document.getElementById("pdfViewer");
        if (!viewer) return;
        try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await viewer.requestFullscreen();
        } catch (error) {
            console.error("Fullscreen error:", error);
        }
    });

    document.addEventListener("fullscreenchange", updateFullscreenLabel);
    window.addEventListener("resize", () => renderPage(pageNumber));
    document.addEventListener("keydown", event => {
        if (event.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
        if (event.key === "ArrowLeft") goToPage(pageNumber - 1);
        if (event.key === "ArrowRight") goToPage(pageNumber + 1);
    });

    const observer = "ResizeObserver" in window ? new ResizeObserver(() => renderPage(pageNumber)) : null;
    observer?.observe(stage);

    const loadingTask = pdfjsLib.getDocument("script.pdf");
    loadingTask.onProgress = progress => {
        if (progress.total && loadingProgress) {
            loadingProgress.style.width = `${(progress.loaded / progress.total) * 100}%`;
        }
    };

    loadingTask.promise.then(async pdf => {
        documentProxy = pdf;
        if (totalLabel) totalLabel.textContent = String(pdf.numPages).padStart(2, "0");
        await renderPage(pageNumber);
        loading?.classList.add("is-hidden");
    }).catch(error => {
        console.error("Unable to load PDF:", error);
        if (loading) loading.innerHTML = '<div class="pdf-loading-label">UNABLE TO LOAD SCRIPT</div>';
    });
})();
