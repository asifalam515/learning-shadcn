const FieldSet = ({ label, children }: { label: string; children: any }) => {
  return (
    <fieldset className="m-2 border-none p-0">
      {label && <legend className="text-md mb-2 font-bold"> {label} </legend>}
      <div className="flex flex-col justify-between self-start">
        {" "}
        {children}{" "}
      </div>
    </fieldset>
  )
}

export default FieldSet
