import useServices from "../api/useService";
import {useEffect, useMemo, useState} from "react";
import {useNavigate} from "react-router-dom";
import useForm from "../hooks/useForm";
import FormField from "../ui/FormField";
import classNames from "classnames";

export const EMAIL_REGEX = new RegExp(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);


function Users() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [users, setUsers] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const validate = (values: any) => {
        const errors: any = {};
        if (!values.name) {
            errors.name = "Name required"
        }
        if (!values.email) {
            errors.email = "Email required"
        } else if (values.email && !EMAIL_REGEX.test(values.email)) {
            errors.email = "Email address is invalid"
        }
        return errors;
    };

    const { fields, values, errors, isValid, setShowErrors } = useForm(
        { name: "", email: "" },
        validate
    );

    console.log(errors)
    console.log('fields', fields)
    console.log('values', values)


    const { data, loading } = useServices({
        url: "https://jsonplaceholder.typicode.com/users",
        autoLoad: true,
    });


    console.log('data', users)

    const filteredUsers = useMemo(() => {
        return users?.filter((user) =>
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase()));
    },[users, search]);


    const onGoToUser = (id:string) => {
        navigate(`/users/${id}`);
    }


    useEffect(() => {
        if (data) {
            setUsers(data.sort((a, b) => a.name.localeCompare(b.name)));
        }
    }, [data]);

    const onAddUser = () => {
        if (isValid) {
           const newUser = { id: Date.now(), ...values }
            setUsers((prev) => [newUser, ...prev]);
            fields.name.onChange("");
            fields.email.onChange("");
        } else {
            setShowErrors(true);
        }
    };

    return (
        <div>
            {loading ? (
                <div className="p-6 text-center text-gray-500">Loading...</div>
            ) : (
                <div className="p-4 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                        <h1 className="text-2xl font-bold text-blue-500">
                            All Users
                        </h1>

                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                        >
                            {showForm ? "Cancel" : "Add User"}
                        </button>
                    </div>
                    {showForm && (
                        <div className="bg-gray-50 p-6 rounded-xl mb-6 shadow-md">
                            <div className="grid md:grid-cols-3 gap-4">
                                <FormField label={"Name"} error={errors.name}>
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        value={values.name}
                                        onChange={(e) => fields.name.onChange(e)}
                                        className={classNames('w-full p-2 border rounded-lg', {'border-red-500' : errors.name})}

                                    />
                                </FormField>
                                <FormField label={"Email"} error={errors.email}>
                                    <input
                                        type="text"
                                        placeholder="Email"
                                        value={values.email}
                                        onChange={(e) => fields.email.onChange(e)}
                                        className={classNames('w-full p-2 border rounded-lg', {'border-red-500' : errors.email})}
                                    />
                                </FormField>
                            </div>

                            <div className="mt-4 text-right">
                                <button
                                    onClick={onAddUser}
                                    className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg transition"
                                >
                                    Save User
                                </button>
                            </div>
                        </div>
                    )}
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Search by Name or Email"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border border-gray-300 p-2 rounded-lg w-full focus:ring-2 focus:ring-blue-400 outline-none"
                        />
                    </div>
                    <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-sm text-left">
                                <thead className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4 hidden md:table-cell">
                                        Company
                                    </th>
                                </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-200">
                                {filteredUsers?.map((user) => (
                                    <tr
                                        key={user.id}
                                        onClick={() => onGoToUser(user.id)}
                                        className="hover:bg-gray-50 cursor-pointer transition duration-200"
                                    >
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            {user.name}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {user.email}
                                        </td>

                                        <td className="px-6 py-4 text-gray-500 hidden md:table-cell">
                                            {user.company?.name}
                                        </td>
                                    </tr>
                                ))}
                                {filteredUsers?.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={3}
                                            className="text-center py-6 text-gray-400"
                                        >
                                            No users found
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Users;