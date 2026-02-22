import {useNavigate, useParams} from "react-router-dom";
import useServices from "../api/useService";
import {HttpMethodEnum} from "../api/types";
import { FiPhone, FiGlobe, FiHome, FiBriefcase, FiArrowLeft } from "react-icons/fi";

function UserDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data } = useServices({
        url: `https://jsonplaceholder.typicode.com/users/${id}`,
        method: HttpMethodEnum.GET,
        autoLoad: true,
    });

    return (
        <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
            <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-8">
                <div className="border-b pb-6 mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">{data?.name}</h1>
                    <p className="text-gray-500">{data?.email}</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            {/*@ts-ignore*/}
                            <span className="text-gray-400"><FiPhone/></span>
                            <div>
                            <h3 className="text-sm text-gray-400">Phone</h3>
                                <p className="font-medium">{data?.phone}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {/*@ts-ignore*/}
                            <FiGlobe className="text-gray-400" />
                            <div>
                                <h3 className="text-sm text-gray-400">Website</h3>
                                <a className="text-blue-500 hover:underline">{data?.website}</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {/*@ts-ignore*/}
                            <FiBriefcase className="text-gray-400" />
                            <div>
                                <h3 className="text-sm text-gray-400">Company</h3>
                                <p className="font-medium">{data?.company?.name}</p>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            {/*@ts-ignore*/}
                            <FiHome className="text-gray-400" />
                            <div>
                                <h3 className="text-sm text-gray-400">Address</h3>
                                <p className="font-medium">
                                    {data?.address?.street}, {data?.address?.suite}
                                </p>
                                <p>
                                    {data?.address?.city}, {data?.address?.zipcode}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >{/*@ts-ignore*/}
                        <FiArrowLeft />
                        Back
                    </button>
                </div>
            </div>
        </div>
    );
}
export default UserDetails