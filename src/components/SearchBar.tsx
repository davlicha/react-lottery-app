type SearchBarProps = {
    onSearchChange: (value: string) => void;
};

export default function SearchBar({ onSearchChange }: SearchBarProps) {
    return (
        <div className="mb-4">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                Search by Name
            </label>
            <input
                type="text"
                id="search"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2"
                placeholder="Enter name to filter..."
                onChange={(e) => onSearchChange(e.target.value)}
            />
        </div>
    );
}