module.exports={
    default:{
        require:[
            "src/world/customWorld.ts",
            "src/step-definitions/**/*.ts",
            "src/hooks/**/*.ts"
        ],
        paths:[
            //"features/**/*.feature"
            "features/recruit/candidate.feature"
        ],
        requireModule:[
            "ts-node/register"
        ],
        format:[
            "progress"
        ]
    }
}; 











