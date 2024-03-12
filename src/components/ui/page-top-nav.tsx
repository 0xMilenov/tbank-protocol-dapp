type StyledPageTopNavProps = {
  children?: React.ReactNode
}

export default function PageTopNav({ children }: StyledPageTopNavProps) {
  return (
    <div className="flex w-full justify-center border-b border-opacity-100 bg-gradient-to-r from-transparent via-lime-500/50 p-4 transition-all duration-200 ease-out">
      {children}
    </div>
  )
}
