import { useState } from 'react';
import type {Participant} from './types';
import RegisterForm from './components/RegisterForm';
import ParticipantsTable from './components/ParticipantsTable';
import WinnersBlock from './components/WinnersBlock';


const MOCK_PARTICIPANTS: Participant[] = [
    { id: 'a1b2c3d4', name: 'Alice Johnson', dob: '1990-05-15', email: 'alice@example.com', phone: '+1555123456' },
    { id: 'b2c3d4e5', name: 'Bob Smith', dob: '1985-08-20', email: 'bob@example.com', phone: '+1555234567' },
    { id: 'c3d4e5f6', name: 'Charlie Brown', dob: '1992-11-30', email: 'charlie@example.com', phone: '+1555345678' },
    { id: 'd4e5f6g7', name: 'Diana Prince', dob: '1980-03-22', email: 'diana@example.com', phone: '+1555456789' },
    { id: 'e5f6g7h8', name: 'Evan Wright', dob: '1995-07-10', email: 'evan@example.com', phone: '+1555567890' },
];

function App() {
    const [participants, setParticipants] = useState<Participant[]>(MOCK_PARTICIPANTS);
    const [winners, setWinners] = useState<Participant[]>([]);

    const addParticipant = (participant: Omit<Participant, 'id'>) => {
        const newParticipant = { ...participant, id: crypto.randomUUID() };
        setParticipants(prev => [...prev, newParticipant]);
    };

    const removeWinner = (id: string) => {
        setWinners(prev => prev.filter(winner => winner.id !== id));
    };

    const selectNewWinner = () => {
        const availableParticipants = participants.filter(
            p => !winners.some(w => w.id === p.id)
        );

        if (winners.length >= 3 || availableParticipants.length === 0) {
            return;
        }

        const randomIndex = Math.floor(Math.random() * availableParticipants.length);
        const newWinner = availableParticipants[randomIndex];

        setWinners(prev => [...prev, newWinner]);
    };

    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6 text-center">Lottery App</h1>

            {/* Блок 1: Переможці  */}
            <WinnersBlock
                winners={winners}
            participants={participants}
            onSelectWinner={selectNewWinner}
            onRemoveWinner={removeWinner}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                {/* Блок 2: Форма реєстрації  */}
                <RegisterForm onAddParticipant={addParticipant} />

                {/* Блок 3: Таблиця учасників  */}
                <ParticipantsTable participants={participants} />
            </div>
        </div>
    );
}

export default App;