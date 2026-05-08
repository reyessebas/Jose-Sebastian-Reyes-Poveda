/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Signal, Wifi, Battery } from 'lucide-react';

export default function StatusBar() {
  return (
    <div className="fixed top-0 inset-x-0 h-12 flex justify-between items-center px-8 z-50 opacity-80 pointer-events-none">
      <span className="text-sm font-medium">9:41</span>
      <div className="flex items-center gap-2">
        <Signal className="w-4 h-4" />
        <Wifi className="w-4 h-4" />
        <Battery className="w-4 h-4" />
      </div>
    </div>
  );
}
