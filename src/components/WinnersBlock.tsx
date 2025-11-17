import type {Participant} from '../types';
import Button from './ui/Button';
import WinnerItem from './WinnerItem';

type WinnersProps = {
    winners: Participant[];
    participants: Participant[];
    onSelectWinner: () => void;
    onRemoveWinner: (id: string) => void;
};

export default function WinnersBlock({
                                         winners,
                                         participants,
                                         onSelectWinner,
                                         onRemoveWinner,
                                     }: WinnersProps) {

    const availableToWinCount = participants.filter(
        (p) => !winners.some((w) => w.id === p.id)
    ).length;

    const isButtonDisabled =
        winners.length >= 3 ||
        participants.length === 0 ||
        availableToWinCount === 0;

    return (
        <div className="p-6 bg-white shadow-md rounded-lg mb-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Winners</h2>
                <Button
                    onClick={onSelectWinner}
                    disabled={isButtonDisabled}
                    variant="primary"
                    className="bg-green-600 hover:bg-green-700 focus:ring-green-500"
                >
                    New winner
                </Button>
            </div>

            {winners.length === 0 ? (
                <p className="text-gray-500">No winners selected yet.</p>
            ) : (
                <div className="flex flex-wrap gap-2">
                    {winners.map(winner => (
                        <WinnerItem
                            key={winner.id}
                            winner={winner}
                            onRemove={onRemoveWinner}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}