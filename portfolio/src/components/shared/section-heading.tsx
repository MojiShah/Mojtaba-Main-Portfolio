
type TSectionHeadingProps = {
    title:string;
    description?:string;
}

export default function SectionHeading({title,description}:TSectionHeadingProps) {
  return (
    <div className="flex flex-col gap-2 text-start">
        <h2 className="text-foreground">{title}</h2>
        {description && (
            <p className="text-muted-foreground">{description}</p>
        )}
    </div>
  )
}
