var btn = document.querySelector("button");
var input = document.querySelector('input');
var data1= document.querySelector("#data1");
btn.addEventListener('click',function(){
    var username = input.value;
    fetchdata(username);
})


function fetchdata(username){
     fetch(`https://api.github.com/users/${username}`).then((raw)=>raw.json()).then((data)=>{
      renderdata(data);
     });
}

function renderdata(data){
     
      const a =  `

            <!-- Avatar -->
            <img src="${data.avatar_url ? data.avatar_url : 'n/a'}" alt="GitHub Avatar"
                class="w-24 h-24 rounded-full mx-auto border-4 border-blue-500" />

            <!-- Name & Bio -->
            <h2 class="text-xl font-semibold text-white mt-4">
               ${data.name ? data.name : 'n/a'}
            </h2>
            <p class="text-gray-300 text-sm mt-1">
              ${data.bio ? data.bio : 'n/a'}
            </p>

            <!-- Stats -->
            <div class="flex justify-around mt-4 text-white">
                <div class="text-center">
                    <p class="font-bold text-lg">${data.public_repos ? data.public_repos : 'n/a'}</p>
                    <p class="text-sm text-gray-300">Repos</p>
                </div>
                <div class="text-center">
                    <p class="font-bold text-lg">${data.followers ? data.followers : 'na'}</p>
                    <p class="text-sm text-gray-300">Followers</p>
                </div>
                <div class="text-center">
                    <p class="font-bold text-lg">${data.following ? data.following : 'na'}</p>
                    <p class="text-sm text-gray-300">Following</p>
                </div>
            </div>

        </div>`

   data1.innerHTML = a;

}