import React from 'react';

export const AppFooter: React.FC = () => {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-gutter-md px-gutter-md lg:px-gutter-lg">
      <div className="max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
        <p className="font-body text-body-md text-light-on-surface-variant">
          งานป้องกันและควบคุมการติดเชื้อ (ICWN / ICN) · โรงพยาบาลราชธานีหนองแค
        </p>
        <p className="font-label text-label-md text-light-on-surface-variant">
          การเข้าถึง 3 ระดับ: บุคคลทั่วไป · ICWN · ICN
        </p>
      </div>
    </footer>
  );
};
