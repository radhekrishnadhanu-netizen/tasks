let appState = {

    workspaceName: "Vetrix Workspace",

    securityConfig: {

        accessLevel: "Admin",

        allowedIpAddresses: [
            "192.168.1.1",
            "10.0.0.5"
        ]

    }

};

console.log(appState.securityConfig.accessLevel);