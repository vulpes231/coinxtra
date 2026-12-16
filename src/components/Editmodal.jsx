import React, { useEffect, useState } from "react";
import { MdClose, MdOutlinePerson, MdCheckCircle } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { editUser } from "../features/userSlice";

const Editmodal = ({ close, user }) => {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    street: user?.address?.street || "",
    state: user?.address?.state || "",
    city: user?.address?.city || "",
    zip: user?.address?.zip || "",
    country: user?.address?.country || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });

  const { userEdited, editUserLoading, editUserError } = useSelector(
    (state) => state.user,
  );

  const handleInput = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editUserLoading) return;

    dispatch(editUser(form));
  };

  useEffect(() => {
    if (!userEdited) return;

    const timeout = setTimeout(() => {
      window.location.reload();
    }, 2000);

    return () => clearTimeout(timeout);
  }, [userEdited]);

  const fields = [
    {
      label: "Email Address",
      name: "email",
      type: "email",
      placeholder: "Enter your email address",
      full: true,
    },
    {
      label: "Phone Number",
      name: "phone",
      type: "tel",
      placeholder: "Enter phone number",
    },
    {
      label: "Street Address",
      name: "street",
      type: "text",
      placeholder: "Enter street address",
    },
    {
      label: "City",
      name: "city",
      type: "text",
      placeholder: "Enter city",
    },
    {
      label: "State / Province",
      name: "state",
      type: "text",
      placeholder: "Enter state",
    },
    {
      label: "Postal / ZIP Code",
      name: "zip",
      type: "text",
      placeholder: "Enter postal code",
    },
    {
      label: "Country",
      name: "country",
      type: "text",
      placeholder: "Enter country",
    },
  ];

  return (
    <section
      onClick={close}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 font-[Poppins]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
              <MdOutlinePerson size={25} />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Edit Profile
              </h3>
              <p className="text-xs text-gray-500">
                Update your personal information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <MdClose size={23} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-5">
            <h4 className="text-sm font-semibold text-gray-800">
              Personal Information
            </h4>
            <p className="mt-1 text-xs text-gray-500">
              Ensure your contact details are up to date.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <div
                key={field.name}
                className={`flex flex-col gap-2 ${
                  field.full ? "sm:col-span-2" : ""
                }`}
              >
                <label
                  htmlFor={field.name}
                  className="text-sm font-medium text-gray-700"
                >
                  {field.label}
                </label>

                <input
                  id={field.name}
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={handleInput}
                  autoComplete="off"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-yellow-500 focus:bg-white focus:ring-2 focus:ring-yellow-100"
                />
              </div>
            ))}
          </div>

          {/* Success Message */}
          {userEdited && (
            <div className="mt-5 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
              <MdCheckCircle size={19} />
              Profile updated successfully!
            </div>
          )}

          {/* Error Message */}
          {editUserError && (
            <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {editUserError}
            </div>
          )}

          {/* Footer */}
          <div className="mt-7 flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={close}
              className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={editUserLoading || userEdited}
              className="rounded-lg bg-yellow-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-yellow-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {editUserLoading
                ? "Updating..."
                : userEdited
                  ? "Updated"
                  : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Editmodal;
