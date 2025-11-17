import type {Participant} from '../types';
import Button from './ui/Button';

type DeleteConfirmationProps = {
    participant: Participant;
    onConfirm: () => void;
    onCancel: () => void;
};

export default function DeleteConfirmation({
                                               participant,
                                               onConfirm,
                                               onCancel,
                                           }: DeleteConfirmationProps) {
    return (
        <div>
            <p className="mb-4">
                Ви дійсно бажаєте видалити учасника{' '}
                <span className="font-semibold">{participant.name}</span> (
                <span className="font-semibold">{participant.email}</span>)?
            </p>
            <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={onCancel}>
                    Ні
                </Button>
                <Button variant="danger" onClick={onConfirm}>
                    Так
                </Button>
            </div>
        </div>
    );
}