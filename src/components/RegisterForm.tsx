import { useState, type FormEvent } from 'react';
import type {Participant} from '../types';
import Button from './ui/Button';
import Input from './ui/Input';

type RegisterFormProps = {
    onAddParticipant: (participant: Omit<Participant, 'id'>) => void;
    isEmailUnique: (email: string) => boolean;
};
type FormState = Omit<Participant, 'id'>;
type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = { name: '', dob: '', email: '', phone: '' };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s-()]{10,}$/;

export default function RegisterForm({ onAddParticipant, isEmailUnique }: RegisterFormProps) {
    const [formData, setFormData] = useState<FormState>(initialState);
    const [errors, setErrors] = useState<FormErrors>({});

    const validate = (data: FormState): FormErrors => {
        const newErrors: FormErrors = {};
        if (!data.name) newErrors.name = 'Name is required';
        if (!data.dob) newErrors.dob = 'Date of Birth is required';
        if (!data.email) newErrors.email = 'Email is required';
        if (data.email && !EMAIL_REGEX.test(data.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (data.email && !isEmailUnique(data.email)) {
            newErrors.email = 'This email is already registered';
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
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const validationErrors = validate(formData);
        setErrors(validationErrors);

        const isValid = Object.keys(validationErrors).length === 0;

        if (isValid) {
            onAddParticipant(formData);
            setFormData(initialState);
            setErrors({});
        }
    };

    return (
        <div className="p-6 bg-white shadow-md rounded-lg">
            <h2 className="text-xl font-semibold mb-1">REGISTER FORM</h2>
            <p className="text-sm text-gray-500 mb-4">Please fill in all the fields.</p>

            <form onSubmit={handleSubmit} noValidate>
                <Input
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    placeholder="Enter user name"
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
                    placeholder="Enter email"
                />
                <Input
                    label="Phone number"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                    placeholder="Enter Phone number"
                />
                <div className="text-right">
                    <Button type="submit">
                        Save
                    </Button>
                </div>
            </form>
        </div>
    );
}