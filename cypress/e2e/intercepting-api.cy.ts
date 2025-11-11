describe("intercepting api", () => {
    describe("GET /api/albums", () => {
        it("should load albums correctly", () => {
            cy.intercept("GET", "/api/albums", {
                statusCode: 200,
                body: [
                    {
                        id: 1,
                        name: "Combat Rock",
                        release_date: 1748725194585,
                        author_name: "Joel Corry",
                        author_id: 1
                    }
                ]
            }).as("getAlbums");

            cy.visit("/");

            cy.wait("@getAlbums");
            cy.get("[data-cy='albumList']").as("albumList");

            cy.get("@albumList").should("have.length", 1);
            cy.get("@albumList").first().should("contain.text", "Combat Rock");
        });

        it("should handle an error response", () => {
            cy.intercept("GET", "/api/albums", {
                statusCode: 500,
                body: {}
            }).as("getAlbums");

            cy.visit("/");
            cy.wait("@getAlbums");

            cy.get("[data-cy='error-message']").should("be.visible");
        });

        it("displaysss loading state only while loading data", () => {
            cy.intercept("GET", "/api/albums", {
                statusCode: 200,
                body: [
                    {
                        id: 1,
                        name: "Combat Rock",
                        release_date: 1748725194585,
                        author_name: "Joel Corry",
                        author_id: 1
                    }
                ]
            }).as("getAlbums");

            cy.visit("/");

            cy.get("[data-cy='loading-state']").should("be.visible");

            cy.wait("@getAlbums");

            cy.get("[data-cy='loading-state']").should("not.exist");
        });

        describe("GET /api/search/*", () => {
            it("should show search results correctly", () => {
                const songName = "How Much is That Doggy in the Window?";
                const albumName = "Combat Rock";
                const authorName = "Ryan Lewis";

                cy.intercept("GET", "/api/search/a", {
                    body: {
                        songs: [
                            {
                                id: 1,
                                name: songName,
                                album_name: "Combat Rock",
                                author_name: "Joel Corry"
                            }
                        ],
                        albums: [
                            {
                                id: 1,
                                name: albumName,
                                release_date: 1748725194585,
                                author_name: "Joel Corry",
                                author_id: 1
                            }
                        ],
                        authors: [
                            {
                                id: 2,
                                name: authorName,
                                bio: "Optio vox amet accusator strenuus audax vicinus virga bestia qui. Blanditiis quae sto ustulo civitas ulterius expedita. Voco terreo tenus sol dicta incidunt porro tres degero. Defleo adhuc solus accendo ut summisse."
                            }
                        ]
                    }
                }).as("getSearch");

                cy.visit("/search?q=a");
                cy.wait("@getSearch");

                cy.get("[data-cy='songsList']").as("songsList");
                cy.get("[data-cy='authorsList']").as("authorsList");
                cy.get("[data-cy='albumsList']").as("albumsList");

                cy.get("@albumsList").should("have.length", 1);
                cy.get("@albumsList").should("contain.text", albumName);
                cy.get("@songsList").should("have.length", 1);
                cy.get("@songsList").should("contain.text", songName);
                cy.get("@authorsList").should("have.length", 1);
                cy.get("@authorsList").should("contain.text", authorName);
            });
        });
    });
});
