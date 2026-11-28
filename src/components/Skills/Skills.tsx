import PageContent from "@/components/Content/PageContent";
import StackData from "@/data/Stack.json";
import { Experience } from "@/types";
import "./skills.css";
import { callApi } from "@/lib/api";
import { getPageBlock } from "@/lib/blocks";

const frenchDate = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function formatDateFr(value: string | null | undefined): string {
  if (!value) return "";

  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return value;

  const date = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
  );
  if (Number.isNaN(date.getTime())) return value;

  return frenchDate.format(date);
}

function experiencesFromResponse(data: unknown): Experience[] {
  const list = Array.isArray(data)
    ? data
    : data &&
        typeof data === "object" &&
        "data" in data &&
        Array.isArray(data.data)
      ? data.data
      : [];

  return [...(list as Experience[])].sort(
    (a, b) =>
      (a.position ?? Number.MAX_SAFE_INTEGER) -
      (b.position ?? Number.MAX_SAFE_INTEGER),
  );
}

async function loadExperiences(): Promise<Experience[]> {
  try {
    const data = await callApi<unknown>("/api/experiences");
    return experiencesFromResponse(data);
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function SkillsComponent() {
  const [experiences, block] = await Promise.all([
    loadExperiences(),
    getPageBlock("competences-parcours"),
  ]);

  return (
    <div className="SkillsStackJob">
      <div className="exprerience">
        <h2 className="titleExprerience">
          {block?.title ?? "Compétences & Parcours"}
        </h2>
        <PageContent blocks={block?.content ?? []} />
        <div className="stackWrap">
          {StackData.Stack.map((stack, index) => (
            <div key={index}>
              <img src={stack.imgStack} alt="" className="imgStack" />
              <p className="titleStack">{stack.titleStack}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="StackJob">
        <div className="jobWrapper">
          {experiences.map((experience, index) => (
            <div key={index}>
              <h5 className="tileJob">{experience.title}</h5>
              <p>{experience.company}</p>
              <p>
                {formatDateFr(experience.start_date)} /{" "}
                {formatDateFr(experience.end_date)}
              </p>
              <p>{experience.type.toLocaleUpperCase("fr-FR")}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
