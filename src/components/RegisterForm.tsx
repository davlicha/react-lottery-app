import { useState } from 'react';
import type {Participant} from '../types';

type RegisterFormProps = {
    onAddParticipant: (participant: Omit<Participant, 'id'>) => void;
};
type FormState = Omit<Participant, 'id'>;
type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
    name: '',
    dob: '',
    email: '',
    phone: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s-()]{10,}$/;

export default function RegisterForm({ onAddParticipant }: RegisterFormProps) {
    const [formData, setFormData] = useState<FormState>(initialState);
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});

    const validate = (data: FormState): FormErrors => {
        const newErrors: FormErrors = {};

        if (!data.name) newErrors.name = 'Name is required';
        if (!data.dob) newErrors.dob = 'Date of Birth is required';
        if (!data.email) newErrors.email = 'Email is required';
        if (!data.phone) newErrors.phone = 'Phone number is required';

        if (data.email && !EMAIL_REGEX.test(data.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (data.phone && !PHONE_REGEX.test(data.phone)) {
            newErrors.phone = 'Invalid phone number format';
        }

        if (data.dob) {
            const today = new Date();
            const dobDate = new Date(data.dob);
            today.setHours(0, 0, 0, 0);

            if (dobDate > today) {
                newErrors.dob = 'Date of Birth cannot be in the future';
            }
        }
        return newErrors;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (touched[name as keyof FormState]) {
            const fieldError = validate({ ...formData, [name]: value })[name as keyof FormState];
            setErrors(prev => ({ ...prev, [name]: fieldError || '' }));
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));

        const fieldError = validate(formData)[name as keyof FormState];
        setErrors(prev => ({ ...prev, [name]: fieldError || '' }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setTouched({ name: true, dob: true, email: true, phone: true });

        const validationErrors = validate(formData);
        setErrors(validationErrors);

        const isValid = Object.keys(validationErrors).length === 0;

        if (isValid) {
            onAddParticipant(formData);
            setFormData(initialState);
            setErrors({});
            setTouched({});
        }
    };

    const getInputClass = (field: keyof FormState) => {
        const baseClass = "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm";
        return errors[field] ? `${baseClass} border-red-500 focus:border-red-500 focus:ring-red-500` : baseClass;
    }

    return (
        <div className="p-6 bg-white shadow-md rounded-lg">
            <h2 className="text-xl font-semibold mb-1">REGISTER FORM</h2>
            <p className="text-sm text-gray-500 mb-4">Please fill in all the fields.</p>
            <form onSubmit={handleSubmit} noValidate>
                {/* Name */}
                <div className="mb-4">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={getInputClass('name')}
                    placeholder="Enter user name"
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                {/* Date of Birth */}
                <div className="mb-4">
                    <label htmlFor="dob" className="block text-sm font-medium text-gray-700">Date of Birth</label>
                    <input
                    type="date"
                    id="dob"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={getInputClass('dob')}
                    />
                    {errors.dob && <p className="mt-1 text-sm text-red-600">{errors.dob}</p>}
                </div>

                {/* Email */}
                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={getInputClass('email')}
                    placeholder="Enter email"
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>

                {/* Phone number */}
                <div className="mb-4">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={getInputClass('phone')}
                    placeholder="Enter Phone number"
                    />
                    {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>

                {/* Save Button */}
                <div className="text-right">
                    <button
                        type="submit"
                        className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
                    >
                        Save
                    </button>
                </div>
            </form>
        </div>
    );
}