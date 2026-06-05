import { Search } from 'lucide-react'
import React from 'react'

export const SearchInput = ({
    name,
    value,
    onChange,
    placeholder
}) => {
    return (
        <div className="relative w-full md:max-w-sm">
            <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#97002f]"
            />
            <input
                name={name}
                value={value}
                onChange={onChange}
                type="text"
                placeholder={placeholder}
                className="h-10 w-full rounded-lg border border-[#ead6cb] focus:border-[#97002f] pl-10 pr-3 text-sm outline-none"
            />
        </div>
    )
}


export const SortSelect = ({
    value,
    onChange,
    options = [],
    placeholder = "Sort By",
    // width = "w-auto",
}) => {
    return (
        <select
            value={value}
            onChange={onChange}
            className={`h-10 rounded-lg border min-w-[150px] border-[#ead6cb] px-3 text-sm text-slate-600 outline-none focus:border-[#97002f] `}
        >
            <option value="">{placeholder}</option>
            {options.map((item) => (
                <option key={item.value} value={item.value}>
                    {item.label}
                </option>
            ))}
        </select>
    );
};