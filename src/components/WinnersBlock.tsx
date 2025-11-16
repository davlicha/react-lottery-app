import type {Participant} from '../types';

type WinnersProps = {
    winners: Participant[];
    participants: Participant[];
    onSelectWinner: () => void;
    onRemoveWinner: (id: string) => void;
};

export default function WinnersBlock({ winners, participants, onSelectWinner, onRemoveWinner }: WinnersProps) {

    const availableToWin = participants.filter(
        p => !winners.some(w => w.id === p.id)
    );

    const isButtonDisabled =
        winners.length >= 3 ||
        participants.length === 0 ||
        availableToWin.length === 0;

    return (
        <div className="p-6 bg-white shadow-md rounded-lg mb-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Winners</h2>
                <button
                    onClick={onSelectWinner}
                    disabled={isButtonDisabled}
                    className="py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer"
                >
                    New winner
                </button>
            </div>

            {winners.length === 0 ? (
                <p className="text-gray-500">No winners selected yet.</p>
            ) : (
                <div className="flex flex-wrap gap-2">
                    {winners.map(winner => (
                        <div
                            key={winner.id}
                            className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium pl-3 pr-2 py-1 rounded-full"
                        >
                            {winner.name}
                            {/* Кнопка для видалення переможця */}
                            <button
                                onClick={() => onRemoveWinner(winner.id)}
                                className="ml-2 text-blue-600 hover:text-blue-800 font-bold cursor-pointer"
                                aria-label={`Remove ${winner.name} from winners`}
                            >
                                &times;
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}