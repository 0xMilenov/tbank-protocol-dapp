type StyledPageTopNavProps = {
  children?: React.ReactNode
}

export default function PageTopNav({ children }: StyledPageTopNavProps) {
  return (
    <div className="border-deepblue via-taolime text-deepblue from-taolime/70 to-taolime/70 flex justify-center border-b border-opacity-100 bg-gradient-to-r p-4 font-semibold shadow-2xl transition-all duration-200 ease-out">
      {children}
    </div>
  )
}
