"use client"

import { Fragment, useState } from "react"

import { SearchBar } from "../search-bar"
import FloatToCurrency from "../ui/floatToCurrency"
import FloatToPrettyNumber from "../ui/floatToPrettyNumber"
import TokenIcon from "../ui/token-icon"

type CollateralData = {
  tokenName: string
  address: string
  mcr: number
  mlr: number
  decimals: number
  oracle: string
  oracleType: string
  borrowRate: number
  cap: number
  capUsage: number
  capUsagePercentage: string
  price: string
  capInUsdo: number
  capUsageInUsdo: number
}

export default function CollateralStatistics({
  collateralData,
}: {
  collateralData: CollateralData[]
}) {
  const [searchValue, setSearchValue] = useState("")

  const filteredCollateralData = collateralData.filter((collateral) => {
    if (searchValue.trim() === "") {
      return true
    }
    return collateral.tokenName
      .toLowerCase()
      .includes(searchValue.toLowerCase().trim())
  })

  return (
    <div className="flex flex-col space-y-4 text-sm">
      <div className="w-full">
        <SearchBar
          onSearch={(query) => {
            setSearchValue(query)
          }}
        />

        <div className="mt-6 hidden max-h-[300px] grid-cols-8 items-center gap-4 overflow-y-auto text-pretty text-xs md:grid">
          <div className="font-semibold">Collateral</div>
          <div className="font-semibold">
            Deposited Tokens
            <br />
            <span className="text-muted-foreground">(n. of tokens)</span>
          </div>
          <div className="font-semibold">
            Deposited Tokens
            <br />
            <span className="text-muted-foreground">($ value)</span>
          </div>
          <div className="font-semibold">MCR</div>
          <div className="font-semibold">MLR</div>
          <div className="font-semibold">
            Borrowing Capacity
            <br />
            <span className="text-muted-foreground">(tokens)</span>
          </div>
          <div className="font-semibold">
            Borrowing Capacity
            <br />
            <span className="text-muted-foreground">(used)</span>
          </div>
          <div className="font-semibold">Issuance Fee</div>

          {filteredCollateralData.map((collateral, index) => (
            <Fragment key={index}>
              <div>
                <div className="flex items-center space-x-2">
                  <TokenIcon symbol={collateral.tokenName} />
                  <span>{collateral.tokenName}</span>
                </div>
              </div>
              <div>
                {collateral.capUsage === 0 ? (
                  0
                ) : (
                  <FloatToPrettyNumber style="decimal">
                    {collateral.capUsage}
                  </FloatToPrettyNumber>
                )}
              </div>
              <div>
                {collateral.capUsageInUsdo === 0 ? (
                  0
                ) : (
                  <FloatToCurrency>{collateral.capUsageInUsdo}</FloatToCurrency>
                )}
              </div>
              <div>{collateral.mcr}</div>
              <div>{collateral.mlr}</div>
              <div>
                {" "}
                <FloatToPrettyNumber style="decimal">
                  {collateral.cap}
                </FloatToPrettyNumber>
              </div>
              <div>
                {collateral.capInUsdo === 0 ? (
                  0
                ) : (
                  <>
                    <FloatToPrettyNumber>
                      {collateral.capUsagePercentage}
                    </FloatToPrettyNumber>
                    %
                  </>
                )}
              </div>
              <div>{collateral.borrowRate * 100}%</div>
            </Fragment>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          {filteredCollateralData.map((collateral, index) => (
            <Fragment key={index}>
              <div className="mt-2 grid grid-cols-2 items-center gap-4 text-pretty border-b p-4 text-xs">
                <div>
                  <div className="flex items-center space-x-2">
                    <TokenIcon symbol={collateral.tokenName} />
                    <span>{collateral.tokenName}</span>
                  </div>
                </div>
                <div></div>
                <div>
                  <div className="font-semibold">
                    Deposited Tokens
                    <br />
                    <span className="text-muted-foreground">
                      (n. of tokens)
                    </span>
                  </div>
                  <div>
                    {collateral.capUsage === 0 ? (
                      0
                    ) : (
                      <FloatToPrettyNumber style="decimal">
                        {collateral.capUsage}
                      </FloatToPrettyNumber>
                    )}
                  </div>
                </div>
                <div>
                  <div className="font-semibold">
                    Deposited Tokens
                    <br />
                    <span className="text-muted-foreground">($ value)</span>
                  </div>
                  <div>
                    {collateral.capUsageInUsdo === 0 ? (
                      0
                    ) : (
                      <FloatToCurrency>
                        {collateral.capUsageInUsdo}
                      </FloatToCurrency>
                    )}
                  </div>
                </div>
                <div>
                  <div className="font-semibold">MCR</div>
                  <div>{collateral.mcr}</div>
                </div>
                <div>
                  <div className="font-semibold">MLR</div>
                  <div>{collateral.mlr}</div>
                </div>
                <div>
                  <div className="font-semibold">
                    Borrowing Capacity
                    <br />
                    <span className="text-muted-foreground">(tokens)</span>
                  </div>
                  <div>
                    <FloatToPrettyNumber style="decimal">
                      {collateral.cap}
                    </FloatToPrettyNumber>
                  </div>
                </div>
                <div>
                  <div className="font-semibold">
                    Borrowing Capacity
                    <br />
                    <span className="text-muted-foreground">(used)</span>
                  </div>
                  <div>
                    {collateral.capInUsdo === 0 ? (
                      0
                    ) : (
                      <>
                        <FloatToPrettyNumber>
                          {collateral.capUsagePercentage}
                        </FloatToPrettyNumber>
                        %
                      </>
                    )}
                  </div>
                </div>
                <div>
                  <div className="font-semibold">Issuance Fee</div>
                  <div>{collateral.borrowRate * 100}%</div>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}
