import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ErrorText } from "../components/Field";
import { useToast } from "../context/ToastContext";
import { fetchAdminData, saveCategory } from "../redux/slices/adminSlice";
import { fetchReports } from "../redux/slices/reportsSlice";

const inputClass =
    "mt-1.5 w-full rounded-xl border border-(--bd-primary) bg-white px-3.5 py-2.5 text-xs text-(--dark) outline-none transition focus:border-(--green) focus:ring-4 focus:ring-(--green-20) placeholder:text-(--disabled2)";
const selectClass =
    "mt-1.5 w-full rounded-xl border border-(--bd-primary) bg-white px-3.5 py-2.5 text-xs text-(--dark) outline-none transition focus:border-(--green) focus:ring-4 focus:ring-(--green-20)";

const ICONS = ["General", "Warning", "Urgent", "Nature", "Water", "Road", "Building"];

function LabelRow({ label }) {
    return (
        <p className="font-(family-name:--font-pm) text-[10px] font-semibold uppercase tracking-widest text-(--disabled)">
            {label}
        </p>
    );
}

function CategoryDrawer({ mode, form, onChange, onClose, onSubmit, error, agencies }) {
    useEffect(() => {
        const handler = e => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", handler);
        document.body.style.overflow = "hidden";
        return () => { document.removeEventListener("keydown", handler); document.body.style.overflow = ""; };
    }, [onClose]);

    const isEdit = mode === "edit";
    const title = isEdit ? form.name || "Edit Category" : "Create routing category";
    const eyebrow = isEdit ? "Edit category" : "New category";

    return (
        <div
            className="fixed inset-0 z-100 flex justify-end bg-(--dark-70)"
            onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
            <section
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="flex h-full w-full max-w-95 flex-col border-l border-(--bd-secondary) bg-(--bg-secondary) shadow-2xl">

                {/* Header */}
                <header className="flex items-start justify-between gap-4 border-b border-(--bd-secondary) px-6 py-5">
                    <div>
                        <p className="font-(family-name:--font-pm) text-[10px] uppercase tracking-widest text-(--disabled)">
                            {eyebrow}
                        </p>
                        <h2 className="mt-1 font-(family-name:--font-f) text-xl font-semibold text-(--dark)">
                            {title}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close drawer"
                        className="cursor-pointer rounded-full p-1 text-(--disabled) transition hover:bg-(--bg-primary) hover:text-(--dark)">
                        ×
                    </button>
                </header>

                <form onSubmit={onSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
                    <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">

                        <div>
                            <LabelRow label="Category name" />
                            <input
                                className={inputClass}
                                placeholder=""
                                value={form.name}
                                onChange={e => onChange("name", e.target.value)}
                                required
                                autoFocus
                            />
                        </div>

                        <div>
                            <LabelRow label="Responsible agency" />
                            <select
                                className={selectClass}
                                value={form.agency || ""}
                                onChange={e => onChange("agency", e.target.value)}
                                required>
                                <option value="">Select agency</option>
                                {agencies.map(a => (
                                    <option key={a.id} value={a.name}>{a.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <LabelRow label="SLA window (hours)" />
                                <input
                                    className={inputClass}
                                    type="number"
                                    min="1"
                                    value={form.sla}
                                    onChange={e => onChange("sla", e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <LabelRow label="Icon" />
                                <select
                                    className={selectClass}
                                    value={form.icon || "General"}
                                    onChange={e => onChange("icon", e.target.value)}>
                                    {ICONS.map(icon => (
                                        <option key={icon} value={icon}>{icon}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <LabelRow label="Citizen-facing label" />
                            <input
                                className={inputClass}
                                placeholder="e.g. Pothole / Sidewalk"
                                value={form.citizenLabel}
                                onChange={e => onChange("citizenLabel", e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <LabelRow label="Citizen hint" />
                            <textarea
                                rows={3}
                                className={`${inputClass} min-h-20 resize-y leading-relaxed`}
                                placeholder="Short examples shown on the filing wizard"
                                value={form.citizenHint || ""}
                                onChange={e => onChange("citizenHint", e.target.value)}
                            />
                        </div>

                        <ErrorText text={error} />
                    </div>

                    <footer className="flex flex-wrap items-center justify-end gap-2.5 border-t border-(--bd-secondary) bg-(--bg-secondary) px-6 py-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer rounded-full border border-(--bd-primary) bg-(--bg-secondary) px-4 py-2 text-xs font-semibold text-(--dark) transition hover:bg-(--bg-primary)">
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="cursor-pointer rounded-full bg-(--success) px-4 py-2 text-xs font-semibold text-(--light) transition hover:opacity-90">
                            {isEdit ? "Save Changes" : "Create Category"}
                        </button>
                    </footer>
                </form>
            </section>
        </div>
    );
}

function IconEdit() {
    return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
    );
}

const emptyForm = { name: "", citizenLabel: "", agency: "", sla: 48, icon: "General", citizenHint: "" };

function useReportCounts() {
    const items = useSelector(state => state.reports.items);
    const counts = {};
    items.forEach(r => {
        counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return counts;
}

export default function AdminCategoriesPage() {
    const dispatch = useDispatch();
    const { showToast } = useToast();
    const admin = useSelector(state => state.admin);
    const reportCounts = useReportCounts();

    const [drawer, setDrawer] = useState(null); 
    const [form, setForm] = useState(emptyForm);
    const [drawerError, setDrawerError] = useState("");

    useEffect(() => {
        dispatch(fetchAdminData());
        dispatch(fetchReports());
    }, [dispatch]);

    const change = (key, value) => { setForm(cur => ({ ...cur, [key]: value })); setDrawerError(""); };

    function openCreate() {
        setForm(emptyForm);
        setDrawerError("");
        setDrawer({ mode: "create" });
    }

    function openEdit(row) {
        setForm({
            name: row.name,
            citizenLabel: row.citizenLabel || "",
            agency: row.agency || "",
            sla: row.sla ?? 48,
            icon: row.icon || "General",
            citizenHint: row.citizenHint || "",
        });
        setDrawerError("");
        setDrawer({ mode: "edit", id: row.id });
    }

    function closeDrawer() { setDrawer(null); setDrawerError(""); }

    function validate() {
        if (!form.name?.trim() || form.name.trim().length < 2) return "Category name must be at least 2 characters.";
        if (!form.citizenLabel?.trim() || form.citizenLabel.trim().length < 2) return "Citizen-facing label is required.";
        if (!form.agency?.trim()) return "Please select a responsible agency.";
        if (!Number.isFinite(Number(form.sla)) || Number(form.sla) < 1) return "SLA window must be at least 1 hour.";
        return "";
    }

    function handleSubmit(e) {
        e.preventDefault();
        const err = validate();
        if (err) return setDrawerError(err);

        dispatch(saveCategory({
            ...(drawer.mode === "edit" ? { id: drawer.id } : {}),
            name: form.name.trim(),
            citizenLabel: form.citizenLabel.trim(),
            agency: form.agency,
            sla: Number(form.sla),
            icon: form.icon || "General",
            citizenHint: (form.citizenHint || "").trim(),
        }));
        showToast(drawer.mode === "edit" ? "Category updated" : "Category created");
        closeDrawer();
    }

    return (
        <section aria-label="Categories">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="font-(family-name:--font-pm) text-[10px] uppercase tracking-widest text-(--disabled)">
                        Routing taxonomy ({admin.categories.length})
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-(--disabled)">
                        Categories route new reports to an agency and define their SLA window.
                    </p>
                </div>
                <button
                    onClick={openCreate}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-(--success) px-4 py-2 text-xs font-semibold text-(--light) transition hover:opacity-90">
                    + Add category
                </button>
            </div>

            <div className="rounded-2xl border border-(--bd-secondary) bg-(--bg-secondary) divide-y divide-(--bd-secondary) overflow-hidden">
                {admin.categories.map(row => {
                    const count = reportCounts[row.name] || 0;
                    return (
                        <div
                            key={row.id}
                            className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition hover:bg-(--bg-primary)/30">
                            <div className="min-w-0 flex-1">
                                <p className="text-[13px] font-semibold text-(--dark)">{row.name}</p>
                                <p className="mt-0.5 text-xs text-(--disabled)">{row.citizenLabel}</p>
                                <p className="mt-0.5 text-[11px] text-(--disabled2)">
                                    Assigned to: {row.agency}
                                </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-4">
                                <span className="whitespace-nowrap text-xs text-(--disabled)">
                                    {row.sla}h SLA
                                </span>
                                <span className="whitespace-nowrap text-xs text-(--disabled)">
                                    {count} {count === 1 ? "report" : "reports"}
                                </span>
                                <button
                                    onClick={() => openEdit(row)}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-(--bd-primary) bg-(--bg-secondary) px-3.5 py-1.5 text-xs font-semibold text-(--success) transition hover:border-(--green) hover:bg-(--bg-primary)">
                                    <IconEdit />
                                    Edit
                                </button>
                            </div>
                        </div>
                    );
                })}

                {admin.categories.length === 0 && (
                    <p className="py-10 text-center text-xs text-(--disabled)">
                        No categories yet. Add one to get started.
                    </p>
                )}
            </div>

            {drawer && (
                <CategoryDrawer
                    mode={drawer.mode}
                    form={form}
                    onChange={change}
                    onClose={closeDrawer}
                    onSubmit={handleSubmit}
                    error={drawerError}
                    agencies={admin.agencies}
                />
            )}
        </section>
    );
}
