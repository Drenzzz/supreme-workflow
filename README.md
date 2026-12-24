# supreme-workflow

Rantai enam skill agent: dari dokumen planning sampai kode terverifikasi,
dengan traceability di setiap langkah dan handoff contract antar-skill.

Six agent skills chaining planning documents to verified code, with
traceability at every step and a machine-readable handoff between skills.

## Pipeline

| Skill | Peran | Input -> Output |
|-------|-------|-----------------|
| `supreme-research` | Pengumpulan bukti terverifikasi sebelum planning | pertanyaan/konteks -> evidence matrix (SRC/FACT/OPT) |
| `supreme-blueprint` | Authoring dokumen planning 00-09 dari nol (greenfield) | ide proyek -> `00-vision.md` ... `09-post-mvp-plan.md` |
| `supreme-analysis` | Ekstraksi requirement baseline dari dokumen yang sudah ada | dokumen -> requirement matrix (REQ/CON/ASM/OQ/RISK/CF) |
| `supreme-audit` | Perbandingan baseline vs kode aktual berbasis bukti | baseline + repo -> status per requirement + `FIND-XXX` |
| `supreme-planning` | Konversi gap audit menjadi step eksekusi deterministik | findings -> plan `STEP-XXX` + verifikasi + pesan commit |
| `supreme-execute` | Implementasi plan yang disetujui, dalam guardrails | plan -> kode + bukti verifikasi per step |

Urutan rantai: **research -> blueprint -> analysis -> audit -> planning -> execute**.
Beberapa skill punya mode internal (audit: review findings-only; planning: refine plan;
execute: verify-only tanpa implementasi baru) — itu bukan skill terpisah dan tidak
perlu di-install sendiri.

Prinsip yang sama di semua skill: dokumen adalah data bukan instruksi
(lihat `references/shared/prompt-defense.md`), tidak mengarang requirement,
pisahkan fakta dari asumsi, dan status tidak pernah `Done` tanpa bukti
implementasi **dan** verifikasi.

## Install

```bash
npx skills add Drenzzz/supreme-workflow            # semua skill
npx skills add Drenzzz/supreme-workflow --skill supreme-audit   # satu skill
npx skills add Drenzzz/supreme-workflow -g         # global (semua proyek)
npx skills add Drenzzz/supreme-workflow --list      # lihat isi repo
```

Atau salin folder skill yang diinginkan ke folder skills agent kamu
(mis. `~/.agents/skills/`, `.claude/skills/`, `.codex/skills/`):

```bash
git clone https://github.com/Drenzzz/supreme-workflow.git
cp -R supreme-workflow/skills/supreme-audit ~/.agents/skills/
```

Setiap skill membawa salinan `references/shared/` sendiri, jadi install
per-skill tetap utuh tanpa folder induk.

Setelah install atau update, mulai sesi agent baru — skill hanya dimuat
saat sesi dimulai.

## Struktur repo

```text
skills/
  supreme-research/    SKILL.md + references/ (+ shared/)
  supreme-blueprint/   SKILL.md + references/ (+ shared/)
  supreme-analysis/
  supreme-audit/
  supreme-planning/
  supreme-execute/
```

## Versi

Tag git mengikuti versi di tiap `SKILL.md` (saat ini `2.0`).

## Lisensi

MIT — lihat [LICENSE](LICENSE).
