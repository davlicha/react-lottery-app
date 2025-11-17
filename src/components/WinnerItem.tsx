import type {Participant} from '../types';

type WinnerItemProps = {
    winner: Participant;
    onRemove: (id: string) => void;
};

export default function WinnerItem({ winner, onRemove }: WinnerItemProps) {
    return (
        <div
            className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium pl-3 pr-2 py-1 rounded-full"
        >
            {winner.name}
            <button
                onClick={() => onRemove(winner.id)}
                className="ml-2 text-blue-600 hover:text-blue-800 font-bold cursor-pointer"
                aria-label={`Remove ${winner.name} from winners`}
            >
                &times;
            </button>
        </div>
    );
}