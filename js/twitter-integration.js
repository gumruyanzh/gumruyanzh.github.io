/**
 * Twitter Integration Module for gumruyanzh.github.io
 * Handles Twitter timeline widget with error handling and fallback
 */

(function() {
    'use strict';

    const TwitterIntegration = {
        config: {
            username: 'gumruyanzh',
            tweetLimit: 5,
            theme: 'light',
            retryAttempts: 3,
            retryDelay: 2000,
            timeout: 10000
        },

        init: function() {
            // Wait for DOM to be ready
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.setupTwitterWidget());
            } else {
                this.setupTwitterWidget();
            }

            // Listen for Twitter widgets loaded event
            this.listenForTwitterEvents();
        },

        setupTwitterWidget: function() {
            const container = document.querySelector('.twitter-container');
            if (!container) {
                console.warn('Twitter container not found');
                return;
            }

            // Check if widget already exists
            const existingWidget = container.querySelector('.twitter-timeline');
            if (!existingWidget) {
                console.warn('Twitter timeline element not found');
                this.createFallback(container);
                return;
            }

            // Add loading indicator
            this.showLoadingState(container);

            // Set timeout for widget loading
            this.setupTimeout(container);
        },

        listenForTwitterEvents: function() {
            // Twitter widget events
            if (typeof twttr !== 'undefined' && twttr.events) {
                twttr.events.bind('loaded', (event) => {
                    console.log('Twitter widgets loaded');
                    this.onWidgetLoaded(event);
                });

                twttr.events.bind('rendered', (event) => {
                    console.log('Twitter widget rendered');
                    this.onWidgetRendered(event);
                });
            } else {
                // Retry if Twitter script not loaded yet
                setTimeout(() => {
                    if (this.retryCount < this.config.retryAttempts) {
                        this.retryCount = (this.retryCount || 0) + 1;
                        this.listenForTwitterEvents();
                    } else {
                        this.handleLoadError();
                    }
                }, this.config.retryDelay);
            }
        },

        showLoadingState: function(container) {
            // Add loading class
            container.classList.add('loading');

            // Create loading indicator if it doesn't exist
            if (!container.querySelector('.twitter-loading')) {
                const loader = document.createElement('div');
                loader.className = 'twitter-loading';
                loader.innerHTML = `
                    <div style="text-align: center; padding: 40px;">
                        <div class="spinner"></div>
                        <p style="margin-top: 20px; color: #666;">Loading tweets...</p>
                    </div>
                `;
                container.insertBefore(loader, container.firstChild);
            }
        },

        hideLoadingState: function(container) {
            container.classList.remove('loading');
            const loader = container.querySelector('.twitter-loading');
            if (loader) {
                loader.remove();
            }
        },

        setupTimeout: function(container) {
            this.loadTimeout = setTimeout(() => {
                if (!container.querySelector('iframe')) {
                    console.warn('Twitter widget load timeout');
                    this.handleLoadError();
                }
            }, this.config.timeout);
        },

        onWidgetLoaded: function(event) {
            clearTimeout(this.loadTimeout);
            const container = document.querySelector('.twitter-container');
            if (container) {
                this.hideLoadingState(container);
            }
        },

        onWidgetRendered: function(event) {
            console.log('Twitter timeline rendered successfully');
            const container = document.querySelector('.twitter-container');
            if (container) {
                container.classList.add('loaded');
                this.trackSuccess();
            }
        },

        handleLoadError: function() {
            console.error('Failed to load Twitter widget');
            const container = document.querySelector('.twitter-container');
            if (container) {
                this.hideLoadingState(container);
                this.createFallback(container);
            }
        },

        createFallback: function(container) {
            // Clear existing content
            container.innerHTML = `
                <div class="twitter-fallback" style="text-align: center; padding: 40px;">
                    <h3 style="margin-bottom: 20px;">Latest Updates</h3>
                    <p style="color: #666; margin-bottom: 30px;">
                        Unable to load tweets at the moment.
                    </p>
                    <a href="https://twitter.com/${this.config.username}"
                       target="_blank"
                       class="btn btn-secondary"
                       style="display: inline-block; padding: 12px 30px; background: #000; color: #fff; text-decoration: none;">
                        View on Twitter →
                    </a>
                </div>
            `;
        },

        // Analytics/Tracking
        trackSuccess: function() {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'twitter_widget_loaded', {
                    'event_category': 'engagement',
                    'event_label': 'timeline'
                });
            }
        },

        // Public API
        reload: function() {
            if (typeof twttr !== 'undefined' && twttr.widgets) {
                const container = document.querySelector('.twitter-container');
                if (container) {
                    container.innerHTML = `
                        <a class="twitter-timeline"
                           data-theme="${this.config.theme}"
                           data-chrome="noheader nofooter noborders"
                           data-tweet-limit="${this.config.tweetLimit}"
                           href="https://twitter.com/${this.config.username}?ref_src=twsrc%5Etfw">
                           Tweets by ${this.config.username}
                        </a>
                    `;
                    twttr.widgets.load(container);
                }
            }
        }
    };

    // Initialize
    TwitterIntegration.init();

    // Expose to global scope for testing
    window.TwitterIntegration = TwitterIntegration;

})();

// Add CSS for loading spinner
const style = document.createElement('style');
style.textContent = `
    .twitter-container.loading .twitter-timeline {
        display: none;
    }

    .spinner {
        width: 40px;
        height: 40px;
        margin: 0 auto;
        border: 3px solid #f3f3f3;
        border-top: 3px solid #000;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }

    .twitter-container.loaded {
        animation: fadeIn 0.5s ease-in;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    .twitter-fallback {
        animation: slideIn 0.3s ease-out;
    }

    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);