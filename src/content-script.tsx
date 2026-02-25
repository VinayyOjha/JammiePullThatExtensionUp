import React from 'react';
import { createRoot, Root } from 'react-dom/client';
import { GuestTooltip } from './components/GuestTooltip';
import {
  extractGuestName,
  calculateTrendingStatus,
  getVideoMetadata
} from './utils/parser';

// Create a root container for our tooltips
const createRootContainer = (): HTMLDivElement => {
  const container = document.createElement('div');
  container.id = 'jre-extension-root';
  container.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 999998;';
  document.body.appendChild(container);
  return container;
};

// Mount the tooltip React component
const mountTooltip = (
  container: HTMLDivElement,
  guestName: string,
  description: string,
  trend: 'viral' | 'trending' | 'normal',
  viewsPerHour: number,
  x: number,
  y: number,
  onClose: () => void
): Root => {
  const tooltipDiv = document.createElement('div');
  tooltipDiv.style.cssText = 'pointer-events: auto;';
  container.appendChild(tooltipDiv);

  const root = createRoot(tooltipDiv);
  root.render(
    <GuestTooltip
      guestName={guestName}
      description={description}
      trend={trend}
      viewsPerHour={viewsPerHour}
      x={x}
      y={y}
      onClose={() => {
        root.unmount();
        container.removeChild(tooltipDiv);
        onClose();
      }}
    />
  );

  return root;
};

// Main content script logic
const initializeExtension = () => {
  let currentTooltipRoot: Root | null = null;
  let rootContainer: HTMLDivElement | null = null;

  const showTooltip = (videoElement: Element, e: MouseEvent) => {
    // Close existing tooltip
    if (currentTooltipRoot) {
      currentTooltipRoot.unmount();
      currentTooltipRoot = null;
    }

    // Create root container if needed
    if (!rootContainer) {
      rootContainer = createRootContainer();
    }

    try {
      const metadata = getVideoMetadata(videoElement);
      if (!metadata) return;

      const guestName = extractGuestName(metadata.title);
      if (!guestName) return;

      const { trend, viewsPerHour } = calculateTrendingStatus(
        metadata.views,
        metadata.uploadedTime
      );

      // Get the video description if available
      let description = '';
      try {
        // Click the video and get description (we'll try a different approach first)
        // For now, use empty description, it will fallback to parsing
        description = metadata.title;
      } catch (err) {
        description = metadata.title;
      }

      const x = e.clientX;
      const y = e.clientY;

      currentTooltipRoot = mountTooltip(
        rootContainer,
        guestName,
        description,
        trend,
        viewsPerHour,
        x,
        y,
        () => {
          currentTooltipRoot = null;
        }
      );
    } catch (error) {
      console.error('[v0] Error showing tooltip:', error);
    }
  };

  const hideTooltip = () => {
    if (currentTooltipRoot) {
      currentTooltipRoot.unmount();
      currentTooltipRoot = null;
    }
  };

  // Find and attach event listeners to video elements
  const attachVideoListeners = () => {
    // YouTube video container selectors
    const videoSelectors = [
      '#video-container',
      '[data-e2e-id="grid-item"]',
      'div[data-testid="grid-item"]',
      'ytd-grid-renderer',
      'ytd-rich-item-renderer'
    ];

    const videoElements = document.querySelectorAll(
      'ytd-grid-item-renderer, ytd-rich-item-renderer, .style-scope.yt-simple-endpoint[href*="watch"]'
    );

    videoElements.forEach((el: Element) => {
      // Check if we already have listeners
      if ((el as any).__jreListenerAttached) return;

      const link = el.querySelector('a[href*="watch"]');
      if (!link) return;

      // Create a hover zone
      const hoverZone = el as HTMLElement;

      hoverZone.addEventListener('mouseenter', (e: MouseEvent) => {
        showTooltip(el, e);
      });

      hoverZone.addEventListener('mouseleave', hideTooltip);

      (el as any).__jreListenerAttached = true;
    });
  };

  // Watch for new videos added via infinite scroll
  const observeForNewVideos = () => {
    const observer = new MutationObserver(() => {
      attachVideoListeners();
    });

    const config = {
      childList: true,
      subtree: true,
      attributes: false,
      characterData: false
    };

    // Observe the main feed container
    const feedContainer = document.querySelector('[data-testid="primary-inner"]') || document.body;
    observer.observe(feedContainer, config);
  };

  // Initialize on page load
  attachVideoListeners();
  observeForNewVideos();

  console.log('[v0] JRE Guest Preview extension initialized');
};

// Start the extension when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeExtension);
} else {
  initializeExtension();
}
