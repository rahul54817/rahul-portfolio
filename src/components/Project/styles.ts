import styled from "styled-components";

export const Container = styled.section`
  margin-top: 15rem;

  h2 {
    text-align: center;
    font-size: 4rem;
    margin-bottom: 4rem;
  }

  .featured-list {
    display: grid;
    gap: 3rem;
  }

  .project {
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    color: #fff;
    background-color: #2b2b2b;
    border: 1px solid #3a3a3a;
    border-radius: 1.2rem;
    transition: border-color 0.25s, transform 0.25s;

    &:hover {
      border-color: var(--green);
      transform: translateY(-4px);
    }
  }

  .featured {
    display: grid;
    grid-template-columns: 3fr 2fr;
    align-items: center;

    .details {
      padding: 3rem;
    }

    h4 {
      font-size: 2.4rem;
    }
  }

  /* Alternate the image side on every second featured project */
  .featured-list > :nth-child(even) .featured {
    grid-template-columns: 2fr 3fr;

    .details {
      order: -1;
    }
  }

  .more-projects {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1.6rem;
    margin: 6rem 0 2.4rem;

    h3 {
      font-size: 2.4rem;
    }
  }

  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;

    button {
      padding: 0.9rem 1.8rem;
      font-size: 1.4rem;
      color: inherit;
      background: transparent;
      border: 1px solid #7a7a7a;

      &:hover {
        border-color: var(--green);
      }

      &.active {
        color: #10331d;
        background: var(--green);
        border-color: var(--green);
      }
    }
  }

  .projects {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(min(100%, 32rem), 1fr));
    align-items: start;
    gap: 2.4rem;
  }

  .details {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    padding: 2rem;
  }

  .category {
    margin-bottom: 0.8rem;
    font-size: 1.3rem;
    font-weight: 500;
    color: var(--green);
  }

  h4 {
    margin-bottom: 1.2rem;
    font-size: 2rem;
    line-height: 1.3;
  }

  p {
    margin-bottom: 2rem;
    font-size: 1.5rem;
    line-height: 1.6;
    color: #d6d6d6;
  }

  .tech-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-bottom: 2rem;

    li {
      padding: 0.5rem 1.1rem;
      font-size: 1.2rem;
      color: var(--green);
      background: #3a3a3a;
      border-radius: 2rem;
    }
  }

  .project-links {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    margin-top: auto;

    a {
      display: inline-flex;
      align-items: center;
      gap: 0.8rem;
      font-size: 1.5rem;
      font-weight: 500;
      color: #fff;
      transition: color 0.25s;

      &:hover {
        color: var(--green);
      }
    }

    img {
      width: 2.4rem;
    }
  }

  button:focus-visible,
  a:focus-visible {
    outline: 2px solid var(--green);
    outline-offset: 2px;
  }

  @media (max-width: 1100px) {
    .featured,
    .featured-list > :nth-child(even) .featured {
      grid-template-columns: minmax(0, 1fr);

      .details {
        order: 0;
        padding: 2rem;
      }
    }
  }

  @media (max-width: 740px) {
    h2 {
      font-size: 3rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .project {
      transition: none;

      &:hover {
        transform: none;
      }
    }
  }
`;

export const GalleryContainer = styled.div`
  position: relative;
  min-width: 0;
  background: #111;

  .screenshot {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    background: none;
    border-radius: 0;
    cursor: zoom-in;

    &:hover {
      filter: none;
    }

    &:focus-visible {
      outline-offset: -3px;
    }

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top left;
    }
  }

  .arrow {
    position: absolute;
    top: 50%;
    width: 4rem;
    height: 4rem;
    font-size: 2.6rem;
    line-height: 1;
    background: rgba(0, 0, 0, 0.7);
    border-radius: 50%;
    transform: translateY(-50%);

    &:hover {
      color: #10331d;
      background: var(--green);
      filter: none;
    }
  }

  .prev {
    left: 1rem;
  }

  .next {
    right: 1rem;
  }

  .dots {
    position: absolute;
    bottom: 0.6rem;
    left: 50%;
    display: flex;
    padding: 0 0.4rem;
    background: rgba(0, 0, 0, 0.7);
    border-radius: 2rem;
    transform: translateX(-50%);
  }

  /* The button is larger than the visible dot so it is easy to tap */
  .dot {
    display: grid;
    place-items: center;
    width: 2.4rem;
    height: 2.4rem;
    background: none;

    &::before {
      content: "";
      width: 0.8rem;
      height: 0.8rem;
      background: #9a9a9a;
      border-radius: 50%;
    }

    &.active::before {
      background: var(--green);
    }
  }
`;

export const LightboxContainer = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
  padding: 6rem 2rem 2rem;
  color: #fff;
  background: rgba(0, 0, 0, 0.92);

  img {
    max-width: 100%;
    min-height: 0;
    max-height: 100%;
    object-fit: contain;
    border-radius: 0.8rem;
  }

  button {
    flex-shrink: 0;
    width: 4.4rem;
    height: 4.4rem;
    font-size: 2.8rem;
    line-height: 1;
    background: #3a3a3a;
    border-radius: 50%;

    &:focus-visible {
      outline: 2px solid var(--green);
      outline-offset: 2px;
    }
  }

  .close {
    position: absolute;
    top: 1rem;
    right: 1.6rem;
  }

  .controls {
    display: flex;
    align-items: center;
    gap: 2rem;
    font-size: 1.6rem;
  }
`;
