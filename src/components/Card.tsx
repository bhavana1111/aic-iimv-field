type Props = { tag?: string; title: string; body: string };

export function Card({ tag, title, body }: Props) {
  return (
    <article className="card">
      {tag && <p className="card__tag">{tag}</p>}
      <h3 className="card__title">{title}</h3>
      <p className="card__body">{body}</p>
    </article>
  );
}
