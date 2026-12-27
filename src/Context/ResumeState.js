import ResumeContext from "./ResumeContext";
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { useReactToPrint } from "react-to-print";
import ThemeTemplateData from "../db/ThemeTemplateData";

const DAILY_TEMPLATES_STORAGE_KEY = "imuhbDailyTemplates_v2";
const LAST_SYNC_STORAGE_KEY = "imuhbLastTemplateSync_v2";
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const FORMAL_WEB_LAYOUTS = [
  { layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", style: "Minimal", columns: 1 },
  { layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", style: "Simple / ATS", columns: 1 },
  { layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", style: "Simple / ATS", columns: 1 },
  { layoutVariant: "swiss-minimal", fontFamily: "Georgia, serif", style: "Minimal", columns: 2 },
  { layoutVariant: "timeline", fontFamily: "Inter, sans-serif", style: "Simple / ATS", columns: 1 },
];

const FORMAL_WEB_COLORS = ["#1a365d", "#2d3748", "#2b6cb0", "#276749", "#319795", "#9b2c2c"];

function formatRepoTitle(slug) {
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

const ResumeState = (props) => {
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onBeforePrint: () => {
      setLoading(true);
    },
    onAfterPrint: () => {
      setLoading(false);
    },
  });

  const userData = JSON.parse(localStorage.getItem("userData"));

  const initialData = {
    personalData: {
      profileImage:
        userData?.personalData?.profileImage ||
        "https://www.w3schools.com/howto/img_avatar.png",
      name: userData?.personalData?.name || "Your Name",
      summary:
        userData?.personalData?.summary ||
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      profile: userData?.personalData?.profile || "Work profile",
      address: userData?.personalData?.address || "Address line",
      phone: userData?.personalData?.phone || "Phone Number",
      email: userData?.personalData?.email || "Email Address",
      skill: userData?.personalData?.skill || "Your, Skills, are, shown, here",
    },
    projectData: {
      projectTitles: {
        pTitle1: userData?.projectData?.projectTitles?.pTitle1 || "Project Title 1",
      },
      projectDesc: {
        pDescription1:
          userData?.projectData?.projectDesc?.pDescription1 || "Project Description 1",
      },
    },
    educationData: {
      educationTitles: {
        eTitle1: userData?.educationData?.educationTitles?.eTitle1 || "Education Title 1",
      },
      educationDesc: {
        eDescription1:
          userData?.educationData?.educationDesc?.eDescription1 || "Education Description 1",
      },
    },
    workData: {
      workTitles: {
        wTitle1: userData?.workData?.workTitles?.wTitle1 || "Work Title 1",
      },
      workDesc: {
        wDescription1:
          userData?.workData?.workDesc?.wDescription1 || "Work Description 1",
      },
    },
    awardData: {
      awards:
        userData?.awardData?.awards ||
        "Certificate of Appreciation - 2019, Certificate of Appreciation - 2018",
    },
  };

  const [themeData, setThemeData] = useState(initialData);
  const [checkProj, setCheckProj] = useState(false);
  const [checkWork, setCheckWork] = useState(false);
  const [checkAward, setCheckAward] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showComponent, setShowComponent] = useState(false);
  const [currentTheme, setCurrentTheme] = useState("Theme1");
  const [selectBtn, setSelectBtn] = useState(true);
  const [accentColor, setAccentColor] = useState(
    localStorage.getItem("imuhbAccentColor") || "#2b6cb0"
  );

  const [dynamicTemplates, setDynamicTemplates] = useState(() => {
    try {
      const saved = localStorage.getItem(DAILY_TEMPLATES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [lastTemplateSync, setLastTemplateSync] = useState(
    () => localStorage.getItem(LAST_SYNC_STORAGE_KEY) || null
  );
  const [syncingTemplates, setSyncingTemplates] = useState(false);

  const updateAccentColor = (color) => {
    setAccentColor(color);
    localStorage.setItem("imuhbAccentColor", color);
  };

  const syncDailyTemplates = useCallback(
    async (force = false) => {
      if (!force && lastTemplateSync) {
        const elapsed = Date.now() - new Date(lastTemplateSync).getTime();
        if (!Number.isNaN(elapsed) && elapsed < ONE_DAY_MS) {
          return { added: 0, skipped: true };
        }
      }

      setSyncingTemplates(true);
      try {
        const collected = [];

        // 1. Fetch curated daily feed updated by the scheduled web fetcher
        try {
          const feedRes = await fetch(`/daily-templates.json?t=${Date.now()}`);
          if (feedRes.ok) {
            const feedJson = await feedRes.json();
            if (Array.isArray(feedJson.templates)) {
              collected.push(...feedJson.templates);
            }
          }
        } catch {
          // Ignore local feed fetch errors in test/offline environments
        }

        // 2. Live web discovery fallback when manually triggered or feed has no new items
        if (force || collected.length === 0) {
          try {
            const q = encodeURIComponent("resume template latex");
            const ghRes = await fetch(
              `https://api.github.com/search/repositories?q=${q}&sort=updated&order=desc&per_page=8`,
              { headers: { Accept: "application/vnd.github+json" } }
            );
            if (ghRes.ok) {
              const ghData = await ghRes.json();
              const today = new Date().toISOString().slice(0, 10);
              (ghData.items || []).slice(0, 4).forEach((repo, idx) => {
                if (!repo.name || repo.archived) return;
                const layout = FORMAL_WEB_LAYOUTS[idx % FORMAL_WEB_LAYOUTS.length];
                collected.push({
                  id: `live-${today}-${repo.id}`,
                  name: formatRepoTitle(repo.name),
                  source: (repo.language || "").toLowerCase().includes("tex")
                    ? "Overleaf / LaTeX"
                    : "Google Docs & Classic ATS",
                  style: layout.style,
                  columns: layout.columns,
                  hasPhoto: false,
                  experienceLevel: idx % 2 === 0 ? "Experienced" : "Fresher / Entry-Level",
                  recommendedTag: layout.columns === 1 ? "Single Column" : "Two Column",
                  defaultColor: FORMAL_WEB_COLORS[idx % FORMAL_WEB_COLORS.length],
                  layoutVariant: layout.layoutVariant,
                  fontFamily: layout.fontFamily,
                  personaIndex: idx % 12,
                  sourceUrl: repo.html_url,
                  fetchedAt: today,
                  isDailyNew: true,
                  description: "",
                });
              });
            }
          } catch {
            // Ignore network errors cleanly
          }
        }

        let addedCount = 0;
        setDynamicTemplates((prev) => {
          const existingNames = new Set(
            [...ThemeTemplateData, ...prev].map((t) => t.name.toLowerCase())
          );
          const existingIds = new Set([...ThemeTemplateData, ...prev].map((t) => t.id));
          const uniqueNew = collected.filter((t) => {
            if (!t || !t.id || !t.name) return false;
            if (existingIds.has(t.id) || existingNames.has(t.name.toLowerCase())) return false;
            existingIds.add(t.id);
            existingNames.add(t.name.toLowerCase());
            return true;
          });
          addedCount = uniqueNew.length;
          const next = [...uniqueNew, ...prev];
          localStorage.setItem(DAILY_TEMPLATES_STORAGE_KEY, JSON.stringify(next));
          return next;
        });

        const nowIso = new Date().toISOString();
        setLastTemplateSync(nowIso);
        localStorage.setItem(LAST_SYNC_STORAGE_KEY, nowIso);
        return { added: addedCount, skipped: false };
      } finally {
        setSyncingTemplates(false);
      }
    },
    [lastTemplateSync]
  );

  useEffect(() => {
    syncDailyTemplates(false);
  }, [syncDailyTemplates]);

  const allTemplates = useMemo(
    () => [...dynamicTemplates, ...ThemeTemplateData],
    [dynamicTemplates]
  );

  return (
    <ResumeContext.Provider
      value={{
        initialData,
        selectBtn,
        setSelectBtn,
        checkAward,
        setCheckAward,
        componentRef,
        handlePrint,
        currentTheme,
        setCurrentTheme,
        accentColor,
        setAccentColor: updateAccentColor,
        showComponent,
        setShowComponent,
        loading,
        setLoading,
        themeData,
        setThemeData,
        checkProj,
        checkWork,
        setCheckProj,
        setCheckWork,
        allTemplates,
        dynamicTemplates,
        lastTemplateSync,
        syncingTemplates,
        syncDailyTemplates,
      }}
    >
      {props.children}
    </ResumeContext.Provider>
  );
};

export default ResumeState;
