export default function Button({children,handleAdd,...props}) {
    return (
        <button {...props} onClick={handleAdd} className="px-4 py-2 text-xs md:text-base rounded-md bg-stone-700 text-stone-400 hover:bg-stone-600  hover:t-ext-stone-100">
            {children}
            </button>
    )
}