<script lang="ts">
    import { goto } from "$app/navigation";
    import SearchListItem from "$lib/components/SearchListItem.svelte";
    import type { Entry } from "$lib/types.js";

    let { data } = $props();

    let entries = $derived<Entry[]>(
        Array.isArray(data.entries) ? data.entries : [],
    );

    let searchQuery = $state("");
    let selectedSubject = $state("");
    let selectedGrade = $state("");

    let availableSubjects = $derived(
        Array.from(new Set(entries.map((e) => e.subject))).sort(),
    );

    let availableGrades = $derived(
        Array.from(
            new Set(
                entries
                    .filter(
                        (e) =>
                            !selectedSubject || e.subject === selectedSubject,
                    )
                    .map((e) => e.grade),
            ),
        ).sort((a, b) => Number(a) - Number(b)),
    );

    let filteredEntries = $derived.by(() => {
        const query = searchQuery.toLowerCase().trim();
        const cleanQuery = query.startsWith("#") ? query.slice(1) : query;

        return entries
            .filter((entry) => {
                const matchesQuery =
                    !cleanQuery ||
                    entry.title.toLowerCase().includes(cleanQuery) ||
                    (entry.description &&
                        entry.description.toLowerCase().includes(cleanQuery)) ||
                    (entry.shortcode &&
                        entry.shortcode.toLowerCase().includes(cleanQuery)) ||
                    (entry.tags &&
                        entry.tags.some((t) =>
                            t.toLowerCase().includes(cleanQuery),
                        ));

                const matchesSubject =
                    !selectedSubject || entry.subject === selectedSubject;
                const matchesGrade =
                    !selectedGrade || entry.grade === selectedGrade;

                return matchesQuery && matchesSubject && matchesGrade;
            })
            .sort((a, b) => a.title.localeCompare(b.title, "de"));
    });

    $effect(() => {
        const trimmed = searchQuery.trim();
        if (trimmed.startsWith("#") && trimmed.length === 4) {
            const code = trimmed.slice(1).toLowerCase();
            const target = entries.find(
                (e) => e.shortcode.toLowerCase() === code,
            );
            if (target) {
                searchQuery = "";
                goto(`/g/${target.path}`);
            }
        }
    });

    function selectSubject(subject: string) {
        selectedSubject = subject;
        selectedGrade = "";
    }

    function clearSubject() {
        selectedSubject = "";
        selectedGrade = "";
    }

    function selectGrade(grade: string) {
        selectedGrade = grade;
    }

    function clearGrade() {
        selectedGrade = "";
    }
</script>

<svelte:head>
    <title>Glossar</title>
</svelte:head>

<div class="max-w-4xl mx-auto py-8 px-4">
    <header class="mb-8">
        <h1 class="text-4xl font-extrabold tracking-tight">Glossar</h1>
        <p class="text-base-content/60 mt-2 text-lg">
            Übersicht aller Glossareinträge nach Fach und Klassenstufe.
        </p>
    </header>

    <div class="space-y-4 mb-8">
        <input
            type="text"
            placeholder="Nach Begriffen suchen oder #code eingeben (z. B. #4pm)..."
            bind:value={searchQuery}
            class="input input-bordered w-full text-base"
        />

        <!-- Filter Dropdowns -->
        <div class="flex flex-wrap items-center gap-2">
            <!-- Subject Dropdown -->
            <div class="join">
                <button
                    class="btn join-item {selectedSubject ? 'btn-primary' : ''}"
                    popovertarget="popover-subject"
                    style="anchor-name:--anchor-subject"
                >
                    {selectedSubject || "Fach auswählen"}
                </button>
                {#if selectedSubject}
                    <button
                        type="button"
                        class="btn join-item hover:text-error"
                        onclick={clearSubject}
                        aria-label="Fach entfernen"
                        title="Fach entfernen"
                    >
                        ✕
                    </button>
                {/if}
            </div>

            <ul
                class="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"
                popover
                id="popover-subject"
                style="position-anchor:--anchor-subject"
            >
                {#each availableSubjects as subject}
                    <li>
                        <button
                            type="button"
                            class={selectedSubject === subject ? "active" : ""}
                            onclick={() => selectSubject(subject)}
                        >
                            {subject}
                        </button>
                    </li>
                {/each}
            </ul>

            <!-- Grade Dropdown (nur sichtbar, wenn Fach ausgewählt ist) -->
            {#if selectedSubject}
                <div class="join">
                    <button
                        class="btn join-item {selectedGrade ? 'btn-accent' : ''}"
                        popovertarget="popover-grade"
                        style="anchor-name:--anchor-grade"
                    >
                        {selectedGrade
                            ? `Klasse ${selectedGrade}`
                            : "Klassenstufe auswählen"}
                    </button>
                    {#if selectedGrade}
                        <button
                            type="button"
                            class="btn join-item hover:text-error"
                            onclick={clearGrade}
                            aria-label="Klassenstufe entfernen"
                            title="Klassenstufe entfernen"
                        >
                            ✕
                        </button>
                    {/if}
                </div>

                <ul
                    class="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"
                    popover
                    id="popover-grade"
                    style="position-anchor:--anchor-grade"
                >
                    {#each availableGrades as grade}
                        <li>
                            <button
                                type="button"
                                class={selectedGrade === grade ? "active" : ""}
                                onclick={() => selectGrade(grade)}
                            >
                                Klasse {grade}
                            </button>
                        </li>
                    {/each}
                </ul>
            {/if}
        </div>
    </div>

    <!-- Entry List -->
    {#if filteredEntries.length === 0}
        <div
            class="text-center py-12 bg-base-200/50 rounded-xl border border-dashed border-base-300"
        >
            <p class="text-base-content/60 text-lg">
                Keine Glossareinträge gefunden.
            </p>
            {#if searchQuery || selectedSubject || selectedGrade}
                <button
                    type="button"
                    class="btn btn-link btn-sm mt-2"
                    onclick={() => {
                        searchQuery = "";
                        clearSubject();
                    }}
                >
                    Filter zurücksetzen
                </button>
            {/if}
        </div>
    {:else}
        <div class="space-y-4">
            {#each filteredEntries as entry (entry.path)}
                <SearchListItem {entry} />
            {/each}
        </div>
    {/if}
</div>
