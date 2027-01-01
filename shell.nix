let 
  nixpkgs = fetchTarball"https://nixos.org/channels/nixos-unstable";
  pkgs = import nixpkgs {config = {}; overlays = [];};
in

pkgs.mkShellNoCC {
    packages = with pkgs;[
      nodejs
      tmux
      opencodee
    ];

    shellHook = "
      tmux new-session -s react_develoment 'nvim .'
    ";
  }

