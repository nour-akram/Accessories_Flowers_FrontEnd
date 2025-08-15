import Loader from "../../components/Loader";
import { useGetProfile } from "../../hooks/useGetProfile";

const Profile = () => {
  const { data: user, isLoading, isError } = useGetProfile();
  console.log(user, "user");

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-lg">Failed to load profile</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className=" rounded-3xl shadow-2xl p-8 max-w-md w-full">
        <div className="flex flex-col items-center">
          <img
            src={user?.userImage}
            alt={user.username}
            className="w-32 h-32 rounded-full object-cover border-4 border-yellow-500 shadow-lg"
          />
          <h2 className="text-2xl font-bold mt-4">{user.username}</h2>
          <p className="text-gray-500 text-sm">{user.email}</p>
        </div>

        <div className="mt-6 flex  items-center  justify-between p-4">
          <h3 className="text-lg font-semibold text-gray-700">Bio</h3>
          <p className=" text-gray-600">{user.bio || "No bio provided yet."}</p>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-full shadow-md transition duration-200 cursor-pointer"
            onClick={() => console.log("Edit profile clicked")}
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
