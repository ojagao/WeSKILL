/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "weskill",
      removal: input?.stage === "production" ? "retain" : "remove",
      home: "aws",
    }
  },
  async run() {
    const table = new sst.aws.Dynamo("Skills", {
      fields: {
        id: "string",
      },
      primaryIndex: {
        hashKey: "id",
      },
    })

    const site = new sst.aws.Nextjs("WeSKILL", {
      link: [table],
    })

    return {
      url: site.url,
      table: table.name,
    }
  },
})
