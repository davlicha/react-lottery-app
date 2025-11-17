import type {Participant} from '../types';
import Button from './ui/Button';

type TableProps = {
    participants: Participant[];
    sortConfig: { key: keyof Participant; direction: 'asc' | 'desc' } | null;
    onSort: (key: keyof Participant) => void;
    onEdit: (participant: Participant) => void;
    onDelete: (participant: Participant) => void;
};

const SortIcon = ({ direction }: { direction?: 'asc' | 'desc' }) => {
    if (!direction) return <span className="text-gray-400">↕</span>;
    return direction === 'asc' ? <span>▲</span> : <span>▼</span>;
};

export default function ParticipantsTable({
                                              participants,
                                              sortConfig,
                                              onSort,
                                              onEdit,
                                              onDelete,
                                          }: TableProps) {

    const getSortDirection = (key: keyof Participant) => {
        if (!sortConfig || sortConfig.key !== key) return undefined;
        return sortConfig.direction;
    };

    const headers: { key: keyof Participant; label: string }[] = [
        { key: 'name', label: 'Name' },
        { key: 'dob', label: 'Date of Birth' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone number' },
    ];

    return (
        <div className="p-6 bg-white shadow-md rounded-lg overflow-x-auto">
            <h2 className="text-xl font-semibold mb-4">Participants List</h2>
            {participants.length === 0 ? (
                <p className="text-gray-500">No participants match the filter.</p>
            ) : (
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                    <tr>
                        {headers.map((header) => (
                            <th
                                key={header.key}
                                scope="col"
                                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                onClick={() => onSort(header.key)}
                            >
                                <div className="flex items-center gap-2">
                                    {header.label}
                                    <SortIcon direction={getSortDirection(header.key)} />
                                </div>
                            </th>
                        ))}
                        <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                            Actions
                        </th>
                    </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                    {participants.map((p) => (
                        <tr key={p.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{p.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{p.dob}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{p.email}</td>
                            <td className="px-6 py-4 whitespace-nowspace text-sm text-gray-500">{p.phone}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                <Button variant="ghost" onClick={() => onEdit(p)}>
                                    Edit
                                </Button>
                                <Button variant="ghost" className="text-red-600 hover:text-red-800" onClick={() => onDelete(p)}>
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}