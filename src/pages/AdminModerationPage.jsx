import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminData } from "../redux/slices/adminSlice";

export default function AdminModerationPage() {
    const dispatch = useDispatch();
    const mod = useSelector(state => state.admin.moderation);

    useEffect(() => { dispatch(fetchAdminData()); }, [dispatch]);

    return (
        <section aria-label="Moderation">
            <p className="mb-5 font-(family-name:--font-pm) text-[10px] uppercase tracking-widest text-(--disabled)">
                Public transparency &amp; content filter log
            </p>

            <div className="rounded-2xl border border-(--bd-secondary) bg-white p-6">
                <h2 className="text-[15px] font-semibold text-(--dark)">
                    Automated PII Redaction Engine
                </h2>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-(--disabled)">
                    Resident phone numbers, full surnames, and email prefixes are automatically stripped prior
                    to caching in the public registry. All media uploads are scanned for illicit metadata and
                    license plate markers.
                </p>

                <div className="mt-5 rounded-xl border border-(--bd-secondary) bg-(--bg-primary) px-5 py-4 font-(family-name:--font-pm) text-xs leading-7 text-(--dark)">
                    <p>Filter Status: {mod.piiRedaction ? "Active" : "Nominal"}</p>
                    <p>PII Rules: {mod.strictPatterns} strict redaction patterns active</p>
                    <p>False report audit threshold: {mod.falseReportThreshold} incidents per IP/subnet</p>
                </div>
            </div>
        </section>
    );
}
