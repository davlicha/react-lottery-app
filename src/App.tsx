import { useState, useMemo } from 'react';
import type {Participant} from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import RegisterForm from './components/RegisterForm';
import ParticipantsTable from './components/ParticipantsTable';
import WinnersBlock from './components/WinnersBlock';
import SearchBar from './components/SearchBar';
import Modal from './components/ui/Modal';
import EditParticipantForm from './components/EditParticipantForm';
import DeleteConfirmation from './components/DeleteConfirmation';

type SortConfig = { key: keyof Participant; direction: 'asc' | 'desc' } | null;

type ModalState =
    | { type: 'none' }
    | { type: 'edit'; participant: Participant }
    | { type: 'delete'; participant: Participant };

const MOCK_PARTICIPANTS: Participant[] = [
    { id: 'a1b2c3d4', name: 'Alice Johnson', dob: '1990-05-15', email: 'alice@example.com', phone: '+1555123456' },
    { id: 'b2c3d4e5', name: 'Bob Smith', dob: '1985-08-20', email: 'bob@example.com', phone: '+1555234567' },
    { id: 'c3d4e5f6', name: 'Charlie Brown', dob: '1992-11-30', email: 'charlie@example.com', phone: '+1555345678' },
];

function App() {

    const [participants, setParticipants] = useLocalStorage<Participant[]>(
        'participants',
        MOCK_PARTICIPANTS
    );

    const [winners, setWinners] = useState<Participant[]>([]);

    const [searchTerm, setSearchTerm] = useState('');

    const [sortConfig, setSortConfig] = useState<SortConfig>(null);

    const [modalState, setModalState] = useState<ModalState>({ type: 'none' });


    const addParticipant = (participant: Omit<Participant, 'id'>) => {
        const newParticipant = { ...participant, id: crypto.randomUUID() };
        setParticipants((prev) => [...prev, newParticipant]);
    };

    const updateParticipant = (updatedParticipant: Participant) => {
        setParticipants((prev) =>
            prev.map((p) => (p.id === updatedParticipant.id ? updatedParticipant : p))
        );
        closeModal();
    };

    const deleteParticipant = (id: string) => {
        setParticipants((prev) => prev.filter((p) => p.id !== id));
        closeModal();
    };

    const selectNewWinner = () => {
        const available = participants.filter(p => !winners.some(w => w.id === p.id));
        if (winners.length >= 3 || available.length === 0) return;
        const newWinner = available[Math.floor(Math.random() * available.length)];
        setWinners((prev) => [...prev, newWinner]);
    };

    const removeWinner = (id: string) => {
        setWinners((prev) => prev.filter((winner) => winner.id !== id));
    };

    const openEditModal = (p: Participant) => setModalState({ type: 'edit', participant: p });
    const openDeleteModal = (p: Participant) => setModalState({ type: 'delete', participant: p });
    const closeModal = () => setModalState({ type: 'none' });

    const handleSort = (key: keyof Participant) => {
        setSortConfig((prev) => {
            const direction = prev && prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc';
            return { key, direction };
        });
    };

    const isEmailUnique = (email: string, currentId: string | null = null) => {
        return !participants.some(
            (p) => p.email === email && p.id !== currentId
        );
    };

    const filteredAndSortedParticipants = useMemo(() => {
        let result = [...participants];

        if (searchTerm) {
            result = result.filter((p) =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (sortConfig) {
            result.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }

        return result;
    }, [participants, searchTerm, sortConfig]);

    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6 text-center">Lottery App (React)</h1>

            <WinnersBlock
                winners={winners}
                participants={participants}
                onSelectWinner={selectNewWinner}
                onRemoveWinner={removeWinner}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <RegisterForm
                    onAddParticipant={addParticipant}
                    isEmailUnique={(email) => isEmailUnique(email)}
                />

                <div>
                    <SearchBar onSearchChange={setSearchTerm} />

                    <ParticipantsTable
                        participants={filteredAndSortedParticipants}
                        sortConfig={sortConfig}
                        onSort={handleSort}
                        onEdit={openEditModal}
                        onDelete={openDeleteModal}
                    />
                </div>
            </div>


            <Modal
                isOpen={modalState.type === 'edit'}
                onClose={closeModal}
                title="Edit Participant"
            >
                {modalState.type === 'edit' && (
                    <EditParticipantForm
                        participant={modalState.participant}
                        onUpdateParticipant={updateParticipant}
                        onCancel={closeModal}
                        isEmailUnique={isEmailUnique}
                    />
                )}
            </Modal>

            <Modal
                isOpen={modalState.type === 'delete'}
                onClose={closeModal}
                title="Confirm Deletion"
            >
                {modalState.type === 'delete' && (
                    <DeleteConfirmation
                        participant={modalState.participant}
                        onConfirm={() => deleteParticipant(modalState.participant.id)}
                        onCancel={closeModal}
                    />
                )}
            </Modal>
        </div>
    );
}

export default App;