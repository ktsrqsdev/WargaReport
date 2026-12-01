import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ErrorText } from "../components/Field";
import { useToast } from "../context/ToastContext";
import { fetchAdminData, saveAgency } from "../redux/slices/adminSlice";
import { isValidEmail } from "../utils/validators";

const inputClass =
    "mt-1.5 w-full rounded-xl border border-(--bd-primary) bg-white px-3.5 py-2.5 text-xs text-(--dark) outline-none transition focus:border-(--green) focus:ring-4 focus:ring-(--green-20) placeholder:text-(--disabled2)";

function LabelRow({ label }) {
    return (
        <p className="font-(family-name:--font-pm) text-[10px] font-semibold uppercase tracking-widest text-(--disabled)">
            {label}
        </p>
    );
}

function AgencyDrawer({ mode, form, onChange, onClose, onSubmit, error }) {
    useEffect(() => {
        const handler = e => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", handler);
        document.body.style.overflow = "hidden";
        return () => { document.removeEventListener("keydown", handler); document.body.style.overflow = ""; };
    }, [onClose]);

    const isEdit = mode === "edit";
    const title = isEdit ? (form.name || "Edit Agency") : "Create municipal bureau";

    return (
        <div
            className="fixed inset-0 z-100 flex justify-end bg-(--dark-70)"
            onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
            <section
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="flex h-full w-full max-w-105 flex-col border-l border-(--bd-secondary) bg-(--bg-secondary) shadow-2xl">

                <header className="flex items-start justify-between gap-4 border-b border-(--bd-secondary) px-6 py-5">
                    <div>
                        <p className="font-(family-name:--font-pm) text-[10px] uppercase tracking-widest text-(--disabled)">
                            {isEdit ? "Edit agency" : "New agency"}
                        </p>
                        <h2 className="mt-1 font-(family-name:--font-f) text-xl font-semibold text-(--dark)">
                            {title}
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
                            <LabelRow label="Agency name" />
                            <input
                                className={inputClass}
                                value={form.name}
                                onChange={e => onChange("name", e.target.value)}
                                required
                                autoFocus
                            />
                        </div>

                        <div>
                            <LabelRow label="Jurisdiction statement" />
                            <textarea
                                rows={3}
                                className={`${inputClass} min-h-17.5 resize-y leading-relaxed`}
                                placeholder=""
                                value={form.jurisdiction}
                                onChange={e => onChange("jurisdiction", e.target.value)}
                            />
                        </div>

                        <div>
                            <LabelRow label="Support hotline" />
                            <input
                                className={inputClass}
                                placeholder="+62 (21) 000-0000"
                                value={form.phone}
                                onChange={e => onChange("phone", e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <LabelRow label="Dispatch email" />
                            <input
                                type="email"
                                className={inputClass}
                                placeholder="dispatch@agency.go.id"
                                value={form.email}
                                onChange={e => onChange("email", e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <LabelRow label="Office address" />
                            <input
                                className={inputClass}
                                placeholder="Street, district, city"
                                value={form.address}
                                onChange={e => onChange("address", e.target.value)}
                            />
                        </div>

                        <div>
                            <LabelRow label="Average response (days)" />
                            <input
                                type="number"
                                min="0"
                                step="0.1"
                                className={inputClass}
                                value={form.avgResponse}
                                onChange={e => onChange("avgResponse", e.target.value)}
                            />
                        </div>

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
                            {isEdit ? "Save Changes" : "Create Agency"}
                        </button>
                    </footer>
                </form>
            </section>
        </div>
    );
}

const emptyForm = { name: "", phone: "", email: "", jurisdiction: "", address: "", avgResponse: 2 };

export default function AdminAgenciesPage() {
    const dispatch = useDispatch();
    const { showToast } = useToast();
    const admin = useSelector(state => state.admin);

    const [drawer, setDrawer] = useState(null); 
    const [form, setForm] = useState(emptyForm);
    const [drawerError, setDrawerError] = useState("");

    useEffect(() => { dispatch(fetchAdminData()); }, [dispatch]);

    const change = (key, value) => { setForm(cur => ({ ...cur, [key]: value })); setDrawerError(""); };

    function openCreate() {
        setForm(emptyForm);
        setDrawerError("");
        setDrawer({ mode: "create" });
    }

    function openEdit(row) {
        setForm({
            name: row.name,
            phone: row.phone ?? "",
            email: row.email ?? "",
            jurisdiction: row.jurisdiction ?? "",
            address: row.address ?? "",
            avgResponse: row.avgResponse ?? 0,
        });
        setDrawerError("");
        setDrawer({ mode: "edit", id: row.id });
    }

    function closeDrawer() { setDrawer(null); setDrawerError(""); }

    function validate() {
        if (!form.name?.trim() || form.name.trim().length < 2) return "Agency name must be at least 2 characters.";
        if (!/^\+?[\d\s()-]{7,20}$/.test((form.phone ?? "").trim())) return "Enter a valid contact phone number.";
        if (!isValidEmail((form.email ?? "").trim().toLowerCase())) return "Please enter a valid dispatch email.";
        return "";
    }

    function handleSubmit(e) {
        e.preventDefault();
        const err = validate();
        if (err) return setDrawerError(err);

        dispatch(saveAgency({
            ...(drawer.mode === "edit" ? { id: drawer.id } : {}),
            name: form.name.trim(),
            phone: form.phone.trim(),
            email: form.email.trim().toLowerCase(),
            jurisdiction: form.jurisdiction.trim(),
            address: form.address.trim(),
            avgResponse: parseFloat(form.avgResponse) || 0,
        }));
        showToast(drawer.mode === "edit" ? "Agency updated" : "Agency created");
        closeDrawer();
    }

    return (
        <section aria-label="Agencies">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="font-(family-name:--font-pm) text-[10px] uppercase tracking-widest text-(--disabled)">
                        Registered municipal bureaus ({admin.agencies.length})
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-(--disabled)">
                        Agencies available for report routing and officer assignment.
                    </p>
                </div>
                <button
                    onClick={openCreate}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-(--success) px-4 py-2 text-xs font-semibold text-(--light) transition hover:opacity-90">
                    + Add agency
                </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-(--bd-secondary) bg-(--bg-secondary)">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-175 text-left text-sm">
                        <thead>
                            <tr className="border-b border-(--bd-secondary) bg-(--bg-primary)/50 font-(family-name:--font-pm) text-[10px] uppercase tracking-wider text-(--disabled)">
                                <th className="px-5 py-3 font-medium">Agency</th>
                                <th className="px-5 py-3 font-medium">Contact phone</th>
                                <th className="px-5 py-3 font-medium">Avg response</th>
                                <th className="px-5 py-3 font-medium">Open cases</th>
                                <th className="px-5 py-3 font-medium">Settings</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-(--bd-secondary)">
                            {admin.agencies.map(row => (
                                <tr key={row.id} className="transition hover:bg-(--bg-primary)/30">
                                    <td className="px-5 py-4 align-middle">
                                        <p className="max-w-75 font-semibold leading-5 text-(--dark)">{row.name}</p>
                                        <p className="mt-0.5 text-[11px] text-(--disabled)">{row.email}</p>
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-4 align-middle text-xs text-(--dark)">
                                        {row.phone}
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-4 align-middle text-xs font-semibold text-(--success)">
                                        {Number(row.avgResponse).toFixed(1)}d
                                    </td>
                                    <td className="px-5 py-4 align-middle text-xs text-(--dark)">
                                        {row.openCases}
                                    </td>
                                    <td className="px-5 py-4 align-middle">
                                        <button
                                            onClick={() => openEdit(row)}
                                            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-(--success) hover:underline">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                            </svg>
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {admin.agencies.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-10 text-center text-xs text-(--disabled)">
                                        No agencies found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {drawer && (
                <AgencyDrawer
                    mode={drawer.mode}
                    form={form}
                    onChange={change}
                    onClose={closeDrawer}
                    onSubmit={handleSubmit}
                    error={drawerError}
                />
            )}
        </section>
    );
}
