module.exports={
    default:{
        require:[
            "src/utils/scenarioContext.ts",
            "src/step-definitions/**/*.ts",
            "src/hooks/**/*.ts"
        ],
        paths:[
            "features/**/*.feature"
        ],
        requireModule:[
            "ts-node/register"
        ],
        format:[
            "progress"
        ]
    }
}; 











