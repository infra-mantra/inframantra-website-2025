import Image from "next/image";
import Section from "../shared/Section.jsx";
import style from "./TeamBanner.module.css";

function TeamBanner(props) {
  return (
    <Section classes={style.teamPageHeader} id="" pageWidth="fluid">
      <div className={style.backgroundImage}>
        <Image
          src={props.bg_img}
          alt=""
          layout="fill"
          objectFit="cover"
          priority
          quality={90}
          sizes="100vw"
        />
      </div>
      <div className={style.overlay}></div>
      <div className={style.pageBannerContent}>
        <div className={style.pageWidth}>
          <h1>{props.title}</h1>
          <p className={style.position}>{props.position}</p>
        </div>
      </div>
      <div className={style.teamMemberImg}>
        {props.member_image && (
          <Image
            src={props.member_image}
            alt={props.title ? `${props.title}, ${props.position || "InfraMantra team member"}` : "Team member"}
            layout="fill"
            objectFit="cover"
            objectPosition="center top"
            priority
            quality={90}
            sizes="(max-width: 600px) 92vw, (max-width: 900px) 45vw, 540px"
          />
        )}
      </div>
    </Section>
  );
}

export default TeamBanner;
