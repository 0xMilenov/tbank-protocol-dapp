type StyledPageTopNavProps = {
  children?: React.ReactNode
}

export default function PageTopNav({ children }: StyledPageTopNavProps) {
  return (
    <div className="via-royalblue from-royalblue/70 to-royalblue/70 flex justify-center border-b border-deepblue border-opacity-100 bg-gradient-to-r p-4 font-semibold text-deepblue shadow-2xl transition-all duration-200 ease-out">
      {children}
    </div>
  )
}
