import { useState, type FormEvent } from 'react';
import type {Participant} from '../types';
import Button from './ui/Button';
import Input from './ui/Input';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s-()]{10,}$/;

type EditFormProps = {
    participant: Participant;
    onUpdateParticipant: (updatedParticipant: Participant) => void;
    onCancel: () => void;
    isEmailUnique: (email: string, currentId: string) => boolean;
};

type FormState = Omit<Participant, 'id'>;
type FormErrors = Partial<Record<keyof FormState, string>>;

export default function EditParticipantForm({
                                                participant,
                                                onUpdateParticipant,
                                                onCancel,
                                                isEmailUnique,
                                            }: EditFormProps) {
    const [formData, setFormData] = useState<FormState>({
        name: participant.name,
        dob: participant.dob,
        email: participant.email,
        phone: participant.phone,
    });
    const [errors, setErrors] = useState<FormErrors>({});

    const validate = (data: FormState): FormErrors => {
        const newErrors: FormErrors = {};
        if (!data.name) newErrors.name = 'Name is required';
        if (!data.dob) newErrors.dob = 'Date of Birth is required';
        if (!data.email) newErrors.email = 'Email is required';
        if (data.email && !EMAIL_REGEX.test(data.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (data.email && !isEmailUnique(data.email, participant.id)) {
            newErrors.email = 'This email is already taken';
        }
        if (!data.phone) newErrors.phone = 'Phone number is required';
        if (data.phone && !PHONE_REGEX.test(data.phone)) {
            newErrors.phone = 'Invalid phone number format';
        }
        if (data.dob) {
            const today = new Date().toISOString().split('T')[0];
            if (data.dob > today) {
                newErrors.dob = 'Date of Birth cannot be in the future';
            }
        }
        return newErrors;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const validationErrors = validate(formData);
        setErrors(validationErrors);

        const isValid = Object.keys(validationErrors).length === 0;

        if (isValid) {
            onUpdateParticipant({ ...formData, id: participant.id });
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            <Input
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
            />
            <Input
                label="Date of Birth"
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                error={errors.dob}
            />
            <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
            />
            <Input
                label="Phone number"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
            />
            <div className="flex justify-end gap-3 mt-6">
                <Button type="button" variant="secondary" onClick={onCancel}>
                    Cancel
                </Button>
                <Button type="submit" variant="primary">
                    Update Data
                </Button>
            </div>
        </form>
    );
}