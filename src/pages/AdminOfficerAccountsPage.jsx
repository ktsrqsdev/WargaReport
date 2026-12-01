import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ErrorText } from "../components/Field";
import { useToast } from "../context/ToastContext";
import { addOfficer, fetchAdminData } from "../redux/slices/adminSlice";
import { isValidEmail, isValidPhone } from "../utils/validators";

const inputClass =
    "mt-1.5 w-full rounded-xl border border-(--bd-primary) bg-white px-3.5 py-2.5 text-xs text-(--dark) outline-none transition focus:border-(--green) focus:ring-4 focus:ring-(--green-20) placeholder:text-(--disabled2)";

    function LabelRow({ label }) {
    return (
        <p className="font-(family-name:--font-pm) text-[10px] font-semibold uppercase tracking-widest text-(--disabled)">
            {label}
        </p>
    );
}

function generatePassword() {
    const chars = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let password = "";
    for (let i = 0; i < 8; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }
    return password;
}

function AccountCreatedModal({ officer, onClose }) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const handler = e => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", handler);
        document.body.style.overflow = "hidden";
        return () => { document.removeEventListener("keydown", handler); document.body.style.overflow = ""; };
    }, [onClose]);

    function handleCopy() {
        navigator.clipboard.writeText(officer.password).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    }

    return (
        <div
            className="fixed inset-0 z-110 flex items-center justify-center bg-(--dark-70) p-4"
            onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
            <section
                role="dialog"
                aria-modal="true"
                aria-label="Account created"
                className="w-full max-w-sm overflow-hidden rounded-2xl border border-(--bd-secondary) bg-white shadow-2xl">
                <div className="flex items-start justify-between px-6 pt-6">
                    <div>
                        <p className="font-(family-name:--font-pm) text-[10px] uppercase tracking-widest text-(--disabled)">
                            Officer account
                        </p>
                        <h2 className="mt-1 font-(family-name:--font-f) text-xl font-semibold text-(--dark)">
                            Account created
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="cursor-pointer rounded-full p-1 text-(--disabled) transition hover:bg-(--bg-primary) hover:text-(--dark)">
                        ×
                    </button>
                </div>

                <div className="px-6 pb-6 pt-3">
                    <p className="text-xs text-(--disabled)">
                        Share these sign-in details with the officer. The password is shown only once.
                    </p>

                    <div className="mt-4 rounded-xl border border-(--bd-secondary) bg-(--bg-primary)/40 p-4 space-y-2.5">
                        <div>
                            <p className="text-[10px] text-(--disabled2)">Full name</p>
                            <p className="text-sm font-semibold text-(--dark)">{officer.name}</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-(--disabled2)">Email</p>
                            <p className="text-xs text-(--dark)">{officer.email}</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-(--disabled2)">Agency</p>
                            <p className="text-xs text-(--dark)">{officer.agency}</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-(--disabled2)">Badge ID</p>
                            <p className="text-xs font-(family-name:--font-pm) text-(--dark)">{officer.badge}</p>
                        </div>
                    </div>

                    <div className="mt-4">
                        <div className="flex items-center justify-between">
                            <p className="font-(family-name:--font-pm) text-[10px] uppercase tracking-widest text-(--disabled)">
                                Generated password
                            </p>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="cursor-pointer text-xs font-semibold text-(--success) hover:underline">
                                {copied ? "Copied!" : "Copy"}
                            </button>
                        </div>
                        <div className="mt-1.5 rounded-lg border border-(--bd-secondary) bg-(--bg-primary) px-3.5 py-2.5 font-(family-name:--font-pm) text-sm tracking-wider text-(--dark)">
                            {officer.password}
                        </div>
                        <p className="mt-1.5 text-[10.5px] text-(--disabled2)">
                            8 characters · uppercase, lowercase, and numbers
                        </p>
                    </div>

                    <div className="mt-5 flex justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer rounded-full bg-(--success) px-5 py-2 text-xs font-semibold text-(--light) transition hover:opacity-90">
                            Done
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

function OfficerDrawer({ form, onChange, onClose, onSubmit, error, agencies }) {
    useEffect(() => {
        const handler = e => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", handler);
        document.body.style.overflow = "hidden";
        return () => { document.removeEventListener("keydown", handler); document.body.style.overflow = ""; };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-100 flex justify-end bg-(--dark-70)"
            onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
            <section
                role="dialog"
                aria-modal="true"
                aria-label="Create officer account"
                className="flex h-full w-full max-w-105 flex-col border-l border-(--bd-secondary) bg-(--bg-secondary) shadow-2xl">

                <header className="flex items-start justify-between gap-4 border-b border-(--bd-secondary) px-6 py-5">
                    <div>
                        <p className="font-(family-name:--font-pm) text-[10px] uppercase tracking-widest text-(--disabled)">
                            Officer access
                        </p>
                        <h2 className="mt-1 font-(family-name:--font-f) text-xl font-semibold text-(--dark)">
                            Create officer account
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="cursor-pointer rounded-full p-1 text-(--disabled) transition hover:bg-(--bg-primary) hover:text-(--dark)">
                        ×
                    </button>
                </header>

                <form onSubmit={onSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
                    <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
                        <div>
                            <LabelRow label="Full name" />
                            <input
                                className={inputClass}
                                value={form.name}
                                onChange={e => onChange("name", e.target.value)}
                                required
                                autoFocus
                            />
                        </div>

                        <div>
                            <LabelRow label="Email address" />
                            <input
                                type="email"
                                className={inputClass}
                                value={form.email}
                                onChange={e => onChange("email", e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <LabelRow label="Phone number" />
                            <input
                                className={inputClass}
                                placeholder="+62 812-0000-0000"
                                value={form.phone}
                                onChange={e => onChange("phone", e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <LabelRow label="Agency" />
                            <select
                                className={inputClass}
                                value={form.agency}
                                onChange={e => onChange("agency", e.target.value)}
                                required>
                                <option value="">Select agency</option>
                                {agencies.map(a => (
                                    <option key={a.id} value={a.name}>{a.name}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <LabelRow label="Badge ID" />
                            <input
                                className={inputClass}
                                placeholder="Auto-generated if blank"
                                value={form.badge}
                                onChange={e => onChange("badge", e.target.value)}
                            />
                        </div>

                        <p className="text-[11px] text-(--disabled2)">
                            Officers sign in with this email and the generated password.
                        </p>

                        <ErrorText text={error} />
                    </div>

                    <footer className="flex flex-wrap justify-end gap-2.5 border-t border-(--bd-secondary) bg-(--bg-secondary) px-6 py-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer rounded-full border border-(--bd-primary) bg-(--bg-secondary) px-4 py-2 text-xs font-semibold text-(--dark) transition hover:bg-(--bg-primary)">
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="cursor-pointer rounded-full bg-(--success) px-4 py-2 text-xs font-semibold text-(--light) transition hover:opacity-90">
                            Create account
                        </button>
                    </footer>
                </form>
            </section>
        </div>
    );
}

const emptyForm = { name: "", email: "", phone: "", agency: "", badge: "" };

export default function AdminOfficerAccountsPage() {
    const dispatch = useDispatch();
    const { showToast } = useToast();
    const admin = useSelector(state => state.admin);

    const [showDrawer, setShowDrawer] = useState(false);
    const [form, setForm] = useState(emptyForm);
    const [drawerError, setDrawerError] = useState("");

    const [createdOfficer, setCreatedOfficer] = useState(null);

    useEffect(() => { dispatch(fetchAdminData()); }, [dispatch]);

    const change = (key, value) => { setForm(cur => ({ ...cur, [key]: value })); setDrawerError(""); };

    function openDrawer() { setForm(emptyForm); setDrawerError(""); setShowDrawer(true); }
    function closeDrawer() { setShowDrawer(false); setDrawerError(""); }

    function validate() {
        if (!form.name?.trim() || form.name.trim().length < 2) return "Full name must be at least 2 characters.";
        if (!isValidEmail((form.email ?? "").trim().toLowerCase())) return "Please enter a valid email address.";
        if (!isValidPhone((form.phone ?? "").trim())) return "Enter a valid mobile number, e.g. +62 812-0000-0000.";
        if (!form.agency?.trim()) return "Please assign an agency.";
        return "";
    }

    function handleSubmit(e) {
        e.preventDefault();
        const err = validate();
        if (err) return setDrawerError(err);

        const password = generatePassword();
        const badge = form.badge.trim() || `WR-OFF-${String(Math.floor(100 + Math.random() * 900))}`;

        const officerData = {
            name: form.name.trim(),
            email: form.email.trim().toLowerCase(),
            phone: form.phone.trim(),
            agency: form.agency,
            badge,
            password,
        };

        dispatch(addOfficer(officerData));
        showToast(`Officer account created for ${form.name.trim()}`);
        closeDrawer();

        setCreatedOfficer({ ...officerData });
    }

    return (
        <section aria-label="Officer Accounts">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="font-(family-name:--font-pm) text-[10px] uppercase tracking-widest text-(--disabled)">
                        Officer accounts
                    </p>
                    <p className="mt-1 text-xs text-(--disabled)">
                        {admin.officers.length} officer{admin.officers.length !== 1 ? "s" : ""} across{" "}
                        {admin.agencies.length} available {admin.agencies.length !== 1 ? "agencies" : "agency"}.
                    </p>
                </div>
                <button
                    onClick={openDrawer}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-(--success) px-4 py-2 text-xs font-semibold text-(--light) transition hover:opacity-90">
                    + Add officer account
                </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-(--bd-secondary) bg-(--bg-secondary)">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-162.5 text-left text-sm">
                        <thead>
                            <tr className="border-b border-(--bd-secondary) bg-(--bg-primary)/50 font-(family-name:--font-pm) text-[10px] uppercase tracking-wider text-(--disabled)">
                                <th className="px-5 py-3 font-medium">Officer</th>
                                <th className="px-5 py-3 font-medium">Agency</th>
                                <th className="px-5 py-3 font-medium">Badge ID</th>
                                <th className="px-5 py-3 font-medium">Phone</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-(--bd-secondary)">
                            {admin.officers.map(row => (
                                <tr key={row.id} className="transition hover:bg-(--bg-primary)/30">
                                    <td className="px-5 py-4 align-middle">
                                        <p className="font-semibold text-(--dark)">{row.name}</p>
                                        <p className="mt-0.5 text-xs text-(--disabled)">{row.email}</p>
                                    </td>
                                    <td className="max-w-65 px-5 py-4 align-middle text-xs text-(--dark)">
                                        {row.agency}
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-4 align-middle font-(family-name:--font-pm) text-xs text-(--dark)">
                                        {row.badge}
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-4 align-middle text-xs text-(--dark)">
                                        {row.phone}
                                    </td>
                                    <td className="px-5 py-4 align-middle">
                                        <span className="rounded-full border border-(--bd-secondary) px-2.5 py-1 text-[10px] font-semibold text-(--success)">
                                            {row.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {admin.officers.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-10 text-center text-xs text-(--disabled)">
                                        No officer accounts yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showDrawer && (
                <OfficerDrawer
                    form={form}
                    onChange={change}
                    onClose={closeDrawer}
                    onSubmit={handleSubmit}
                    error={drawerError}
                    agencies={admin.agencies}
                />
            )}

            {createdOfficer && (
                <AccountCreatedModal
                    officer={createdOfficer}
                    onClose={() => setCreatedOfficer(null)}
                />
            )}
        </section>
    );
}
