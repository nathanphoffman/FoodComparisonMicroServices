import type { Saved } from "../../logic/DietSaved";

export type SettingsProps = { saved: Saved; onChange: (patch: Partial<Saved>) => void };
