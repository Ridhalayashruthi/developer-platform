'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Move,
  ZoomIn,
  ZoomOut,
  Calendar,
} from 'lucide-react';
import type {
  PDFDocumentProxy,
  PDFDocumentLoadingTask,
  RenderTask,
} from 'pdfjs-dist/types/src/display/api';

export interface SignaturePlacement {
  pageNumber: number;
  xPercent: number;
  yPercent: number;
  widthPercent: number;
  includeDate: boolean;
}

interface PdfWorkspaceProps {
  pdfFile: File;
  signatureUrl: string | null;
  placement: SignaturePlacement;
  onPlacementChange: (placement: SignaturePlacement) => void;
}

export default function PdfWorkspace({
  pdfFile,
  signatureUrl,
  placement,
  onPlacementChange,
}: PdfWorkspaceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadError, setLoadError] = useState("");
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isDraggingSig, setIsDraggingSig] = useState(false);
  const [isSelected, setIsSelected] = useState(true);
  const dragOffset = useRef({ x: 0, y: 0 });

  const formattedDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const [prevSignatureUrl, setPrevSignatureUrl] = useState<string | null>(
    signatureUrl
  );
  if (signatureUrl !== prevSignatureUrl) {
    setPrevSignatureUrl(signatureUrl);
    if (signatureUrl) setIsSelected(true);
  }

  useEffect(() => {
    let isMounted = true;
    let loadingTask: PDFDocumentLoadingTask | null = null;
    const loadPdf = async () => {
      try {
        const pdfjsLib = await import('pdfjs-dist/build/pdf.mjs');
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const arrayBuffer = await pdfFile.arrayBuffer();
        if (!isMounted) return;
        const task: PDFDocumentLoadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(arrayBuffer),
        });
        loadingTask = task;
        const pdf = await task.promise;

        if (isMounted) {
          setPdfDoc(pdf);
          setNumPages(pdf.numPages);
          setCurrentPage(1);
        }
      } catch {
        if (isMounted) setLoadError('Could not open this PDF. Try another file or unlock it first.');
      }
    };
    loadPdf();
    return () => {
      isMounted = false;
      void loadingTask?.destroy().catch(() => undefined);
    };
  }, [pdfFile]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let renderTask: RenderTask | null = null;
    let cancelled = false;

    const renderPage = async () => {
      const page = await pdfDoc.getPage(currentPage);
      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = canvasRef.current;
      if (cancelled || !canvas) return;
      const context = canvas.getContext('2d');
      if (!context) return;

      canvas.height = viewport.height;
      canvas.width = viewport.width;

      renderTask = page.render({
        canvas,
        canvasContext: context,
        viewport,
      });
      await renderTask.promise;
    };

    void renderPage().catch(() => {
      if (!cancelled) setLoadError("Could not display this PDF page.");
    });
    return () => {
      cancelled = true;
      if (renderTask) renderTask.cancel();
    };
  }, [pdfDoc, currentPage]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsSelected(true);
    if ((e.target as HTMLElement).closest('button')) return;
    if (!containerRef.current) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = containerRef.current.getBoundingClientRect();
    const sigLeftPx = placement.xPercent * rect.width;
    const sigTopPx = placement.yPercent * rect.height;

    dragOffset.current = {
      x: e.clientX - rect.left - sigLeftPx,
      y: e.clientY - rect.top - sigTopPx,
    };
    setIsDraggingSig(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingSig || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();

    let newX = (e.clientX - rect.left - dragOffset.current.x) / rect.width;
    let newY = (e.clientY - rect.top - dragOffset.current.y) / rect.height;

    newX = Math.max(0, Math.min(1 - placement.widthPercent, newX));
    newY = Math.max(0, Math.min(0.92, newY));

    onPlacementChange({
      ...placement,
      pageNumber: currentPage,
      xPercent: newX,
      yPercent: newY,
    });
  };

  const handlePointerUp = () => {
    setIsDraggingSig(false);
  };

  const changePage = (delta: number) => {
    const next = Math.max(1, Math.min(numPages, currentPage + delta));
    setCurrentPage(next);
    onPlacementChange({ ...placement, pageNumber: next });
  };

  const adjustSize = (delta: number) => {
    const nextWidth = Math.max(
      0.1,
      Math.min(0.6, Number((placement.widthPercent + delta).toFixed(2)))
    );
    const clampedX = Math.min(1 - nextWidth, placement.xPercent);
    onPlacementChange({
      ...placement,
      widthPercent: nextWidth,
      xPercent: clampedX,
    });
  };

  return (
    <div className='flex-1 flex flex-col bg-inset/80'>
      {/* Page Navigation Sub-bar */}
      <div className='bg-card border-b border-border px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-subtle'>
        <div className='flex items-center gap-2'>
          <button
            type='button'
            aria-label='Previous PDF page'
            disabled={!pdfDoc || currentPage <= 1}
            onClick={() => changePage(-1)}
            className='p-1 rounded hover:bg-secondary disabled:opacity-40'
          >
            <ChevronLeft className='w-4 h-4' />
          </button>
          <span className='font-medium' aria-live='polite'>
            Page {currentPage} of {numPages}
          </span>
          <button
            type='button'
            aria-label='Next PDF page'
            disabled={!pdfDoc || currentPage >= numPages}
            onClick={() => changePage(1)}
            className='p-1 rounded hover:bg-secondary disabled:opacity-40'
          >
            <ChevronRight className='w-4 h-4' />
          </button>
        </div>

        {signatureUrl ? (
          <span className='text-brand font-medium'>
            {isSelected
              ? 'Drag to move • Click outside signature to preview clean look'
              : 'Click signature anytime to resize or reposition'}
          </span>
        ) : (
          <span className='text-muted-foreground'>
            Click &ldquo;Create Signature&rdquo; above to place your stamp
          </span>
        )}
      </div>

      {loadError && <p role="alert" className="p-4 text-sm text-danger">{loadError}</p>}
      {!pdfDoc && !loadError && <p role="status" className="p-4 text-sm text-subtle">Opening PDF…</p>}
      {signatureUrl && pdfDoc && <div className="flex flex-wrap items-center gap-2 border-b border-border bg-card px-4 py-3">
        <span className="text-sm text-subtle">Move signature:</span>
        {([["Left", -0.02, 0], ["Right", 0.02, 0], ["Up", 0, -0.02], ["Down", 0, 0.02]] as const).map(([label, x, y]) => (
          <button key={label} type="button" className="min-h-11 rounded-lg border border-control-border px-3 text-sm hover:bg-secondary"
            onClick={() => onPlacementChange({ ...placement, xPercent: Math.max(0, Math.min(1 - placement.widthPercent, placement.xPercent + x)), yPercent: Math.max(0, Math.min(0.92, placement.yPercent + y)) })}>{label}</button>
        ))}
      </div>}
      {/* Scrollable Page Canvas Stage */}
      <div
        className='flex-1 overflow-auto p-6 flex justify-center items-start min-h-130'
        onPointerDown={() => setIsSelected(false)}
      >
        <div
          ref={containerRef}
          className='relative shadow-2xl bg-paper select-none'
        >
          <canvas ref={canvasRef} className='max-w-full h-auto block' />

          {signatureUrl && placement.pageNumber === currentPage && (
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onLostPointerCapture={handlePointerUp}
              style={{
                left: `${placement.xPercent * 100}%`,
                top: `${placement.yPercent * 100}%`,
                width: `${placement.widthPercent * 100}%`,
              }}
              className={`absolute touch-none rounded-lg p-1.5 cursor-move transition-all ${
                isSelected
                  ? isDraggingSig
                    ? 'border-2 border-paper-selection bg-paper-highlight/40 shadow-xl'
                    : 'border-2 border-paper-selection border-dashed bg-paper-highlight/20 hover:bg-paper-highlight/40'
                  : 'border-2 border-transparent hover:border-paper-selection/60'
              }`}
            >
              {isSelected && (
                <div className='absolute -top-8 left-0 bg-card text-foreground text-[10px] font-medium px-2 py-1 rounded-md flex items-center gap-1.5 shadow-md whitespace-nowrap z-10 border border-control-border'>
                  <Move className='w-3 h-3 text-brand' />
                  <button
                    type='button'
                    onClick={() => adjustSize(-0.04)}
                    title='Shrink signature'
                    className='hover:bg-muted p-0.5 rounded'
                  >
                    <ZoomOut className='w-3.5 h-3.5' />
                  </button>
                  <button
                    type='button'
                    onClick={() => adjustSize(0.04)}
                    title='Enlarge signature'
                    className='hover:bg-muted p-0.5 rounded'
                  >
                    <ZoomIn className='w-3.5 h-3.5' />
                  </button>
                  <span className='text-muted-foreground'>|</span>
                  <button
                    type='button'
                    onClick={() =>
                      onPlacementChange({
                        ...placement,
                        includeDate: !placement.includeDate,
                      })
                    }
                    className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition-colors ${
                      placement.includeDate
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted text-subtle'
                    }`}
                  >
                    <Calendar className='w-3 h-3' />
                    Date
                  </button>
                </div>
              )}

              <img
                src={signatureUrl}
                alt='Placed signature'
                draggable={false}
                className='w-full h-auto pointer-events-none'
              />

              {placement.includeDate && (
                <div className='text-[11px] font-mono text-paper-ink text-left pl-1 pt-1 mt-0.5 border-t border-paper-line/80 pointer-events-none'>
                  Signed: {formattedDate}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}