import type {Participant} from '../types';

type TableProps = {
    participants: Participant[];
};

export default function ParticipantsTable({ participants }: TableProps) {
    return (
        <div className="p-6 bg-white shadow-md rounded-lg overflow-x-auto">
            <h2 className="text-xl font-semibold mb-4">Participants List</h2>
            {participants.length === 0 ? (
                <p className="text-gray-500">No participants registered yet.</p>
            ) : (
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date of Birth</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone number</th>
                    </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                    {participants.map((p, index) => (
                        <tr key={p.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{p.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{p.dob}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{p.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{p.phone}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}