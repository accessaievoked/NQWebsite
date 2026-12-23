export function PendingSlot({ label, detail, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[18px] border border-dashed border-navy-300 bg-blue-50/70 px-4 py-6 text-center ${className}`}
    >
      <span className="font-sans text-[11px] font-semibold tracking-[0.6px] uppercase text-navy-800">
        Pending Figma Asset / Copy
      </span>
      <p className="mt-1 font-sans text-[13px] font-medium text-grey-900">
        {label}
      </p>
      {detail && (
        <p className="mt-1 max-w-[360px] font-sans text-[11px] leading-[16px] text-grey-700">
          {detail}
        </p>
      )}
    </div>
  )
}
