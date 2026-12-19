function History({ items, onSelect, onClear }) {
  return (
    <div
      dir="rtl"
      className="w-64 max-h-[480px] overflow-y-auto p-4 rounded-2xl bg-gray-800 text-white"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold">تاریخچه</h2>
        <button
          onClick={onClear}
          disabled={items.length === 0}
          className="px-3 py-1 rounded-lg bg-red-500 text-sm text-white cursor-pointer hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          پاک کردن
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-gray-400">هنوز محاسبه‌ای انجام نشده</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id}>
              <button
                dir="ltr"
                onClick={() => onSelect(item.result)}
                className="w-full flex flex-col items-end p-2 rounded-xl bg-gray-700 cursor-pointer hover:bg-gray-600"
              >
                <span className="text-xs text-gray-400">{item.expression} =</span>
                <span className="text-xl">{item.result}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default History;