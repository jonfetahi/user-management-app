import { useState, useMemo } from "react";

function useForm(definition: any, validation: (values: any) => any = () => ({})) {
    const [values, setValues] = useState(definition);
    const [showErrors, setShowErrors] = useState(false);


    const [errors, isValid] = useMemo(() => {
        const errors = validation(values);
        const isValid = !errors || Object.keys(errors).length === 0;
        return [errors, isValid];
    }, [values, showErrors]);


    const fields = useMemo(() => {
        const fields: any = {};
        Object.keys(values).forEach((name) => {
            fields[name] = {
                name,
                value: values[name],
                onChange: (e: any) => {
                    const value = e?.target ? e.target.value : e;
                    setValues((prev) => ({ ...prev, [name]: value }));
                },
                error: showErrors ? errors[name] : null,
            };
        });
        return fields;
    }, [values, errors, showErrors]);

    return {
        fields,
        values,
        errors,
        isValid,
        showErrors,
        setShowErrors,
    };
}

export default useForm;