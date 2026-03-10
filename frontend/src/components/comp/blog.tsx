export const Blog = (props : any) => {
    return (
        <div className="mx-auto max-w-md space-y-4">   
            <h1 className="text-2xl font-semibold">{props.title}</h1>
            <p>
                {
                    props.content
                }
            </p>

        </div>
    )
}