module.exports={
    default:{
        require:[
            "src/world/customWorld.ts",
            "src/step-definitions/**/*.ts",
            "src/hooks/**/*.ts"
        ],
        paths:[
            //"features/**/*.feature"
            "features/leave/leave.feature"
        ],
        requireModule:[
            "ts-node/register"
        ],
        format:[
            "progress"
        ]
    }
}; 











