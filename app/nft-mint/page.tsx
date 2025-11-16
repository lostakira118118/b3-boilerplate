import { AnySpendNFTButton } from "@b3dotfun/sdk/anyspend/react";

function NFTMinting() {
  const nftContract = {
    contractAddress: "0x9c275ff1634519E9B5449ec79cd939B5F900564d",
    chainId: 8333,
    name: "Example NFT Collection",
    imageUrl: "https://example.com/nft.jpg",
    price: "1000000000000000000", // 1 ETH in wei
    priceFormatted: "1.0 ETH",
    currency: {
      chainId: 8333,
      address: "0x0000000000000000000000000000000000000000", // Native token address
      symbol: "ETH",
      name: "Ether",
      decimals: 18,
      metadata: {
        logoURI: "https://example.com/eth-logo.png"
      }
    },
    description: "Example NFT Collection",
    tokenId: 1,
    type: "erc721" as const
  };

  return (
    <AnySpendNFTButton
      nftContract={nftContract}
      recipientAddress="0x..."
    />
  );
}