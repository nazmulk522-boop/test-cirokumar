/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const TARGET_URL = 'https://chirakumar-kez8wpw5.manus.space';
const TARGET_HOST = 'chirakumar-kez8wpw5.manus.space';

export default function App() {
  useEffect(() => {
    try {
      window.location.replace(TARGET_URL);
    } catch {
      window.location.href = TARGET_URL;
    }
  }, []);

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 bg-[#fafafa] text-[#141413]">
      <div className="w-full max-w-md flex flex-col items-center text-center gap-6">
        <div className="w-full h-[2px] bg-[#e6e5e2] overflow-hidden rounded-full" aria-hidden="true">
          <div className="h-full w-1/2 bg-[#141413] animate-subtle-progress" />
        </div>

        <div className="space-y-2.5">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413] text-balance">
            আপনাকে নিয়ে যাওয়া হচ্ছে
          </h1>
          <p className="text-sm sm:text-base text-[#575653] leading-relaxed">
            কোনো অনুমতি ছাড়াই স্বয়ংক্রিয়ভাবে{' '}
            <span className="font-[family-name:var(--font-latin)] font-medium text-[#141413] break-all">
              {TARGET_HOST}
            </span>{' '}
            সাইটে প্রবেশ করানো হচ্ছে।
          </p>
        </div>

        <a
          href={TARGET_URL}
          target="_top"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-[#141413] rounded-md hover:bg-[#2b2b29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] transition-colors whitespace-nowrap shrink-0"
        >
          <span>এখনই প্রবেশ করুন</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </main>
  );
}
