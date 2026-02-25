'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">JRE</span>
            </div>
            <span className="font-bold text-white">Guest Preview</span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="#features" 
              className="text-slate-300 hover:text-white transition-colors text-sm"
            >
              Features
            </a>
            <a 
              href="#setup" 
              className="text-slate-300 hover:text-white transition-colors text-sm"
            >
              Setup
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-balance">
            Know Your JRE Guest Before You Click
          </h1>
          <p className="text-xl text-slate-300 mb-8 text-balance max-w-2xl mx-auto">
            Hover over any Joe Rogan Experience video to instantly see guest details, their achievements, and whether the episode is trending
          </p>
        </div>

        {/* Hero Image - Feature Demo */}
        <div className="relative mb-16">
          <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-8 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Video Grid Mock */}
              <div className="space-y-4">
                <h3 className="text-slate-300 text-sm font-semibold mb-4">YouTube Videos</h3>
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div 
                      key={i}
                      className="bg-slate-700/50 rounded-lg h-24 flex items-center justify-center border border-slate-600 hover:border-slate-500 transition-colors cursor-pointer group relative"
                    >
                      <div className="text-slate-400 text-sm">Video {i}</div>
                      {/* Tooltip Preview */}
                      <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-800 border border-slate-600 rounded-lg p-3 w-56 shadow-lg">
                        <div className="space-y-2">
                          <div className="font-semibold text-white text-sm">Guest Name</div>
                          <div className="text-xs text-slate-300">Career & achievements summary</div>
                          <div className="flex gap-2 mt-3">
                            <span className="px-2 py-1 bg-red-600/30 text-red-300 text-xs rounded">🔥 Viral</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feature Highlight */}
              <div className="flex flex-col justify-center">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-semibold mb-2">Smart Guest Info</h4>
                    <p className="text-slate-300 text-sm">Automatically extracts guest details from video descriptions and Wikipedia</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Trending Detection</h4>
                    <p className="text-slate-300 text-sm">See if an episode is viral, trending, or normal based on views per hour</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">No Clicks Needed</h4>
                    <p className="text-slate-300 text-sm">Hover to preview – all the info you need without opening the video</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mb-20">
          <Button 
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8"
            onClick={() => {
              const setupSection = document.getElementById('setup');
              setupSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Get Started
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-slate-900/50 border-y border-slate-800 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-16 text-center">Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-red-500 rounded-full"></div>
              </div>
              <h3 className="text-white font-semibold mb-2">Guest Details</h3>
              <p className="text-slate-300 text-sm">Bio, career, achievements – all at a glance when you hover over videos</p>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-gradient-to-tr from-red-500 to-orange-500 rounded-full"></div>
              </div>
              <h3 className="text-white font-semibold mb-2">Trending Status</h3>
              <p className="text-slate-300 text-sm">See if episodes are viral, trending, or normal with smart view-per-hour analytics</p>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full"></div>
              </div>
              <h3 className="text-white font-semibold mb-2">Lightning Fast</h3>
              <p className="text-slate-300 text-sm">Smart caching keeps data fresh and makes the extension blazingly fast</p>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full"></div>
              </div>
              <h3 className="text-white font-semibold mb-2">YouTube Dark Theme</h3>
              <p className="text-slate-300 text-sm">Perfectly matches YouTube's native dark theme for seamless integration</p>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full"></div>
              </div>
              <h3 className="text-white font-semibold mb-2">Infinite Scroll</h3>
              <p className="text-slate-300 text-sm">Works perfectly with YouTube's infinite scroll loading of new videos</p>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full"></div>
              </div>
              <h3 className="text-white font-semibold mb-2">Privacy Focused</h3>
              <p className="text-slate-300 text-sm">Data cached locally, no tracking, no external data sharing</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Trending Indicator Legend */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Trending Indicators</h2>
        
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-red-600 rounded-full"></div>
              <span className="font-semibold text-white">Viral</span>
            </div>
            <p className="text-slate-300 text-sm mb-3">100k+ views per hour</p>
            <div className="bg-red-600/20 border border-red-600 rounded px-3 py-1 inline-block text-red-300 text-xs font-medium">
              VIRAL
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full"></div>
              <span className="font-semibold text-white">Trending</span>
            </div>
            <p className="text-slate-300 text-sm mb-3">50k - 100k views per hour</p>
            <div className="bg-orange-600/20 border border-orange-600 rounded px-3 py-1 inline-block text-orange-300 text-xs font-medium">
              TRENDING
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-slate-500 rounded-full"></div>
              <span className="font-semibold text-white">Normal</span>
            </div>
            <p className="text-slate-300 text-sm mb-3">Below 50k views per hour</p>
            <div className="bg-slate-600/20 border border-slate-600 rounded px-3 py-1 inline-block text-slate-300 text-xs font-medium">
              NORMAL
            </div>
          </div>
        </div>
      </section>

      {/* Setup Section */}
      <section id="setup" className="bg-slate-900/50 border-y border-slate-800 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Setup Instructions</h2>

          <div className="space-y-8">
            {/* Step 1 */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">1</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-2">Install Dependencies</h3>
                  <p className="text-slate-300 mb-4">Install required build tools for the extension</p>
                  <div className="bg-slate-900 border border-slate-700 rounded p-3 font-mono text-sm text-slate-300 overflow-x-auto">
                    <span className="text-red-400">$</span> pnpm install && pnpm add -D webpack webpack-cli ts-loader copy-webpack-plugin
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">2</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-2">Build the Extension</h3>
                  <p className="text-slate-300 mb-4">Compile the React extension code into a Chrome-compatible bundle</p>
                  <div className="bg-slate-900 border border-slate-700 rounded p-3 font-mono text-sm text-slate-300 overflow-x-auto">
                    <span className="text-red-400">$</span> pnpm run build:ext
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">3</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-2">Load in Chrome</h3>
                  <p className="text-slate-300 mb-4">Open Chrome extensions and load the built extension folder</p>
                  <ol className="space-y-2 text-slate-300 text-sm">
                    <li>• Visit <code className="bg-slate-900 px-2 py-1 rounded text-slate-100">chrome://extensions</code></li>
                    <li>• Toggle <span className="font-semibold">Developer mode</span> (top right)</li>
                    <li>• Click <span className="font-semibold">Load unpacked</span></li>
                    <li>• Select the <code className="bg-slate-900 px-2 py-1 rounded text-slate-100">dist/</code> folder</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">4</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-2">Start Using</h3>
                  <p className="text-slate-300">Visit JRE channel on YouTube and hover over any video to see guest details!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 bg-blue-600/10 border border-blue-600/30 rounded-lg p-6">
            <h4 className="text-white font-semibold mb-2">Development Mode</h4>
            <p className="text-slate-300 text-sm mb-3">For live development with auto-rebuild on file changes:</p>
            <div className="bg-slate-900 border border-slate-700 rounded p-3 font-mono text-sm text-slate-300 overflow-x-auto">
              <span className="text-red-400">$</span> pnpm run build:ext:watch
            </div>
          </div>
        </div>
      </section>

      {/* Documentation Links */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Documentation</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a 
            href="/docs/quick-start"
            className="bg-slate-800 border border-slate-700 hover:border-slate-500 rounded-lg p-4 transition-colors"
          >
            <div className="w-6 h-6 bg-yellow-500 rounded mb-3"></div>
            <h4 className="text-white font-semibold mb-1">Quick Start</h4>
            <p className="text-slate-400 text-sm">Get up and running in 5 minutes</p>
          </a>

          <a 
            href="/docs/features"
            className="bg-slate-800 border border-slate-700 hover:border-slate-500 rounded-lg p-4 transition-colors"
          >
            <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-rose-400 rounded mb-3"></div>
            <h4 className="text-white font-semibold mb-1">Features</h4>
            <p className="text-slate-400 text-sm">All extension capabilities</p>
          </a>

          <a 
            href="/docs/architecture"
            className="bg-slate-800 border border-slate-700 hover:border-slate-500 rounded-lg p-4 transition-colors"
          >
            <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-indigo-400 rounded mb-3"></div>
            <h4 className="text-white font-semibold mb-1">Architecture</h4>
            <p className="text-slate-400 text-sm">Technical structure & design</p>
          </a>

          <a 
            href="/docs/customization"
            className="bg-slate-800 border border-slate-700 hover:border-slate-500 rounded-lg p-4 transition-colors"
          >
            <div className="w-6 h-6 bg-gradient-to-br from-violet-400 to-purple-400 rounded mb-3"></div>
            <h4 className="text-white font-semibold mb-1">Customization</h4>
            <p className="text-slate-400 text-sm">Modify colors, styles & behavior</p>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-slate-400 text-sm mb-4">
            JRE Guest Preview Extension – Built with React, TypeScript & Chrome Manifest V3
          </p>
          <p className="text-slate-500 text-xs">
            This extension is unofficial and not affiliated with Joe Rogan or Spotify
          </p>
        </div>
      </footer>
    </main>
  );
}
