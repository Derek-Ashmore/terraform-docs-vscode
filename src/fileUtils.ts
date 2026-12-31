const fs = require('fs');

export function hasTerraformContent(directory: string) {
    let answer = false;
    fs.readdirSync(directory).forEach( function(file: string) {
        if (file.endsWith('.tf')) {
            answer = true;
        }
    });

    return answer;
}

const { execFileSync } = require('child_process');

export function executableIsAvailable(name: string){
    try{ execFileSync(name, { encoding: 'utf8' }); return true;}
    catch(error){return false;}
}