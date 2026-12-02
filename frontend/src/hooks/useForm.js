
import { useState } from 'react';

function useForm(initialValues = {}) {
    const [values, setValues] = useState(initialValues);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setValues((previousValues) => ({
            ...previousValues,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const setFieldValue = (name, value) => {
        setValues((previousValues) => ({
            ...previousValues,
            [name]: value
        }));
    };

    const resetForm = () => {
        setValues(initialValues);
    };

    const handleSubmit = (callback) => (event) => {
        event.preventDefault();
        callback(values);
    };

    return {
        values,
        setValues,
        handleChange,
        setFieldValue,
        resetForm,
        handleSubmit
    };
}

export default useForm;
